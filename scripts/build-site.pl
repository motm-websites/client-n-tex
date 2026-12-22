#!/usr/bin/env perl
# build-site.pl — builds the generated parts of the site from the guides in
# pseo-pages/ (runs last in the Site Pipeline, after normalize-pseo.pl):
#
#   - pseo-pages/index.html       the Guides page (all guides, newest first,
#                                 live search, CTA band, ItemList +
#                                 BreadcrumbList JSON-LD)
#   - index.html                  the "Latest guides" and "Supplying bag makers
#                                 in Africa" blocks, and the footer Guides column
#   - partials/footer.html and every guide: the same footer Guides column
#   - pseo-sitemap.xml            the Guides page + every guide; lastmod is the
#                                 guide's dateModified, else datePublished
#                                 (never a git date)
#   - sitemap.xml                 the homepage
#   - llms.txt
#
# Generated content sits between <!-- name:start --> and <!-- name:end -->
# markers; nothing outside them is touched. The Guides page carries the same
# header, footer, analytics and icons that sync-site-shell.mjs would add, so a
# later sync run leaves it unchanged. Writes a file only when its content
# changes, so a second run changes 0 files.
#
# Usage: perl scripts/build-site.pl [--check]
use strict;
use warnings;
use utf8;
use FindBin qw($Bin);
use lib "$Bin/lib";
use Pseo qw(
  $ROOT $SITE $BRAND $ORG_ID $WA_BASE $OG_IMAGE
  read_text write_text read_index guide_slugs page_path
  html_escape attr_escape decode_entities get_title title_part get_meta get_h1
  jsonld_blocks json_compact loud format_long_date
);

binmode STDOUT, ':encoding(UTF-8)';
binmode STDERR, ':encoding(UTF-8)';

my $check = grep { $_ eq '--check' } @ARGV;
my @would;
my $changed = 0;

# Brazil, Indonesia and the USA stay live but get no homepage links.
my $NO_HOME = qr/brazil|indonesia|\busa\b/i;
my $LATEST_N = 6;
my @AFRICA = (
  'jute-bag-printing-machine-export-from-india-for-african-jute-bag-manufacturers',
  'jute-bag-printing-machine-exporter-to-ethiopia',
  'jute-bag-printing-machine-exporter-ivory-coast',
  'jute-bag-printing-machine-exporter-to-tanzania',
  'jute-bag-printing-machine-manufacturer-in-india-exporting-to-uganda',
  'jute-bag-manufacturing-machine-solutions-for-ghana-packaging-industry',
);
my $WA_SITE = "$WA_BASE?text=" . 'Hello%2C%20I%27m%20enquiring%20about%20N-TEX%20Machinery.';

# ---------------------------------------------------------------- guides
my @guides;
for my $s (guide_slugs()) {
  my ($h) = read_text(page_path($s));
  my ($dp, $dm);
  for my $b (jsonld_blocks($h)) {
    next unless $b->[1] && ref $b->[1] eq 'HASH' && ($b->[1]{'@type'} // '') eq 'Article';
    ($dp, $dm) = ($b->[1]{datePublished}, $b->[1]{dateModified});
    last;
  }
  my $title = decode_entities(title_part(get_title($h)));
  $title = decode_entities(get_h1($h)) if $title eq '';
  my $meta = decode_entities(get_meta($h));
  my @w = split ' ', $meta;
  my $summary = @w > 20 ? join(' ', @w[0 .. 19]) . '…' : $meta;
  $summary =~ s/[,;:]…\z/…/;
  # The Ahmedabad factory is unconfirmed (TODO-CLIENT on that guide), so lists never
  # repeat it: that card shows its title only.
  $summary = "" if $summary =~ /Ahmedabad/i;
  my $pub = substr($dp // '', 0, 10);
  my $mod = substr($dm // $dp // '', 0, 10);
  loud("build-site: $s has no datePublished in its Article JSON-LD") if $pub eq '';
  push @guides, { slug => $s, title => $title, summary => $summary, pub => $pub, mod => $mod,
                  url => "$SITE/pseo-pages/$s.html", path => "/pseo-pages/$s.html" };
}
@guides = sort { ($b->{pub} cmp $a->{pub}) || ($a->{slug} cmp $b->{slug}) } @guides;
my %by = map { $_->{slug} => $_ } @guides;
my $N = @guides;
my @home = grep { "$_->{slug} $_->{title}" !~ $NO_HOME } @guides;
my @latest = @home[0 .. ($LATEST_N <= @home ? $LATEST_N - 1 : $#home)];
my ($newest_mod) = sort { $b cmp $a } map { $_->{mod} } @guides;

# Cross-check with index.json (report only).
my %in_index = map { $_->{slug} => 1 } grep { ref $_ eq 'HASH' && $_->{slug} } @{ read_index() };
for (@guides) { loud("build-site: $_->{slug} is not in pseo-pages/index.json") unless $in_index{ $_->{slug} } }

# ---------------------------------------------------------------- blocks
sub card {
  my ($g, $ind) = @_;
  my $date = $g->{mod} ne '' ? qq{\n$ind  <p class="guide-card__date">Updated <time datetime="$g->{mod}">} . format_long_date($g->{mod}) . '</time></p>' : '';
  return qq{$ind<article class="machinery-card guide-card">\n}
       . qq{$ind  <h3><a href="$g->{path}">} . html_escape($g->{title}) . qq{</a></h3>\n}
       . ($g->{summary} ne "" ? qq{$ind  <p>} . html_escape($g->{summary}) . "</p>" : "") . $date . "\n"
       . qq{$ind</article>};
}

my $ind = ' ' x 8;
my $latest_block = qq{$ind<div class="machinery-grid guides-grid">\n}
  . join("\n", map { card($_, "$ind  ") } @latest)
  . qq{\n$ind</div>\n$ind<p class="guides-home__more"><a href="/pseo-pages/">See all guides &rarr;</a></p>};

my @africa = grep { defined } map { $by{$_} // do { loud("build-site: Africa guide $_ not found"); undef } } @AFRICA;
my $africa_block = qq{$ind<div class="machinery-grid guides-grid">\n}
  . join("\n", map { card($_, "$ind  ") } @africa)
  . qq{\n$ind</div>};

my $fi = ' ' x 10;
my $footer_block = join("\n",
  (map { qq{$fi<li><a href="$_->{path}">} . html_escape($_->{title}) . '</a></li>' } @latest),
  qq{$fi<li><a href="/pseo-pages/">All guides &rarr;</a></li>});

sub put_block {
  my ($html, $name, $content, $file) = @_;
  my $n = $html =~ s{(<!-- \Q$name\E:start -->)\n?.*?([ \t]*<!-- \Q$name\E:end -->)}{$1\n$content\n$2}s;
  loud("build-site: markers <!-- $name:start/end --> not found in $file") unless $n;
  return $html;
}

sub save {
  my ($rel, $content, $eol) = @_;
  my $path = "$ROOT/$rel";
  my $old = -e $path ? (read_text($path))[0] : undef;
  return if defined $old && $old eq $content;
  if ($check) { push @would, $rel; return }
  write_text($path, $content, $eol // "\n");
  $changed++;
  print "built: $rel\n";
}

# index.html
my ($home, $home_eol) = read_text("$ROOT/index.html");
$home = put_block($home, 'latest-guides', $latest_block, 'index.html');
$home = put_block($home, 'africa-guides', $africa_block, 'index.html');
$home = put_block($home, 'footer-guides', $footer_block, 'index.html');
save('index.html', $home, $home_eol);

# partials/footer.html
if (-e "$ROOT/partials/footer.html") {
  my ($f, $e) = read_text("$ROOT/partials/footer.html");
  save('partials/footer.html', put_block($f, 'footer-guides', $footer_block, 'partials/footer.html'), $e);
}

# every guide's footer (the same column sync-site-shell.mjs copies from index.html)
for my $g (@guides) {
  my ($h, $e) = read_text(page_path($g->{slug}));
  next unless $h =~ /<!-- footer-guides:start -->/;
  save("pseo-pages/$g->{slug}.html", put_block($h, 'footer-guides', $footer_block, "$g->{slug}.html"), $e);
}

# ---------------------------------------------------------------- the Guides page
my ($nav) = $home =~ /((?:<!-- site-shell:header -->\s*)?<nav id="nav".*?<\/nav>)/s;
my ($footer) = $home =~ /((?:<!-- site-shell:footer -->\s*)?<footer id="footer".*?<\/footer>)/s;
my ($ga) = $home =~ /(<!-- Google tag \(gtag\.js\) -->\s*<script async src="https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=[A-Z0-9-]+"><\/script>\s*<script>.*?<\/script>)/s;
my ($fonts) = $home =~ /(<style>\s*\/\* Self-hosted Inter.*?<\/style>)/s;
my @icons = $home =~ /(<link\b[^>]*\brel="(?:shortcut icon|icon|apple-touch-icon(?:-precomposed)?)"[^>]*>)/gi;
die "build-site: index.html lacks the nav, footer, Google tag or icons\n" unless $nav && $footer && $ga && @icons;
s/\A<!-- site-shell:(?:header|footer) -->\s*// for $nav, $footer;
my ($base_css) = read_text("$ROOT/partials/site-shell-base.css");
$base_css =~ s/\A\s+|\s+\z//g;

sub for_page {    # same as forPage() in sync-site-shell.mjs
  my ($block, $page) = @_;
  $block =~ s/(<a\b[^>]*\bid="footer-top-link"[^>]*\bhref=")#[^"]*"/$1$page#top"/;
  $block =~ s/\bhref="#([^"]+)"/href="\/#$1"/g;
  return $block;
}

my $gp_title = 'Jute & Woven Sack Machine Guides | N-TEX Machinery';
my $gp_desc = 'Buyer guides from N-TEX Machinery on jute and woven sack printing machines, cutting machines, bale presses and planning a bag plant in India and Africa.';
my $gp_url = "$SITE/pseo-pages/";

my @items = map { { '@type' => 'ListItem', position => $_ + 1, url => $guides[$_]{url}, name => $guides[$_]{title} } } 0 .. $#guides;
my $itemlist = json_compact({ '@context' => 'https://schema.org', '@type' => 'ItemList', name => 'N-TEX Machinery Guides',
  numberOfItems => $N, itemListOrder => 'https://schema.org/ItemListOrderDescending', itemListElement => \@items });
my $crumbs = json_compact({ '@context' => 'https://schema.org', '@type' => 'BreadcrumbList', itemListElement => [
  { '@type' => 'ListItem', position => 1, name => 'Home', item => "$SITE/" },
  { '@type' => 'ListItem', position => 2, name => 'Guides', item => $gp_url } ] });

my $cards = join "\n", map {
  my $g = $_;
  my $search = lc "$g->{title} $g->{summary}";
  $search =~ s/[^\p{L}\p{N}' ]+/ /g; $search =~ s/\s+/ /g; $search =~ s/^ | $//g;
  qq{      <li class="gp-card" data-search="} . attr_escape($search) . qq{">\n}
  . qq{        <h3><a href="$g->{path}">} . html_escape($g->{title}) . qq{</a></h3>\n}
  . ($g->{summary} ne "" ? qq{        <p>} . html_escape($g->{summary}) . qq{</p>\n} : "")
  . ($g->{mod} ne '' ? qq{        <p class="gp-card__date">Updated <time datetime="$g->{mod}">} . format_long_date($g->{mod}) . qq{</time></p>\n} : '')
  . qq{      </li>}
} @guides;

my $page_css = <<'CSS';
<style>
  body { font-family: var(--font-body); color: var(--brand-fg); background: #f8f9fa; -webkit-font-smoothing: antialiased; }
  .gp { max-width: 1120px; margin: 0 auto; padding: 7.5rem 1.25rem 4rem; }
  .gp *, .gp *::before, .gp *::after { box-sizing: border-box; }
  .gp-crumbs { font-size: 0.85rem; color: #5d6873; margin: 0 0 0.75rem; }
  .gp-crumbs a { color: #0070a8; }
  .gp-crumbs span[aria-hidden] { margin: 0 0.25rem; }
  .gp h1 { font-family: var(--font-display); font-weight: 800; font-size: clamp(1.75rem, 4vw, 2.5rem); line-height: 1.2; letter-spacing: -0.02em; margin: 0 0 1rem; }
  .gp-intro { font-size: 1.0625rem; line-height: 1.7; color: #444f5a; max-width: 70ch; margin: 0 0 0.75rem; }
  .gp-intro a { color: #0070a8; text-decoration: underline; text-underline-offset: 3px; }
  .gp-search { margin: 1.75rem 0 0.5rem; }
  .gp-search label { display: block; font-weight: 600; margin: 0 0 0.4rem; }
  .gp-search input { width: 100%; max-width: 520px; font: inherit; font-size: 1rem; padding: 0.7rem 0.9rem; border: 1px solid #c9d3dd; border-radius: 6px; background: #fff; }
  .gp-search input:focus { outline: 2px solid #0086c6; outline-offset: 1px; }
  .gp-count { font-size: 0.9rem; color: #5d6873; margin: 0 0 1.25rem; }
  .gp h2 { font-family: var(--font-display); font-size: 1.35rem; margin: 0 0 1rem; }
  .gp-list { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem; }
  .gp-card { background: #fff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 1.4rem 1.35rem; display: flex; flex-direction: column; gap: 0.6rem; }
  .gp-card[hidden] { display: none; }
  .gp-card h3 { font-family: var(--font-display); font-size: 1rem; line-height: 1.35; margin: 0; }
  .gp-card h3 a { color: var(--brand-fg); text-decoration: none; }
  .gp-card h3 a:hover { color: #0070a8; text-decoration: underline; }
  .gp-card p { margin: 0; font-size: 0.9rem; line-height: 1.6; color: #444f5a; flex: 1; }
  .gp-card .gp-card__date { flex: 0; font-size: 0.8125rem; color: #5d6873; }
  .gp-none { display: none; color: #444f5a; }
  .gp-cta { margin: 3rem 0 0; padding: 2rem 1.5rem; border-radius: 8px; background: #14212c; color: #fff; text-align: center; }
  .gp-cta h2 { color: #fff; margin: 0 0 0.5rem; }
  .gp-cta p { margin: 0 0 1.25rem; color: #d7e0e8; }
  .gp-cta-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.75rem; }
  .gp-btn { display: inline-block; padding: 0.75rem 1.4rem; border-radius: 6px; font-weight: 600; text-decoration: none; color: #fff; background: #0070a8; min-height: 44px; }
  .gp-btn--whatsapp { background: #0b6b5f; }
  .gp-btn:hover { filter: brightness(1.08); }
  @media (max-width: 1024px) { .gp-list { grid-template-columns: repeat(2, 1fr); } }
  @media (max-width: 600px) { .gp-list { grid-template-columns: 1fr; } .gp { padding-top: 6.5rem; } }
</style>
CSS
chomp $page_css;

my $page = join "\n",
  '<!doctype html>',
  '<html lang="en">',
  '<head>',
  $ga,
  '<meta charset="utf-8" />',
  '<meta name="viewport" content="width=device-width, initial-scale=1" />',
  '<title>' . html_escape($gp_title) . '</title>',
  '<meta name="description" content="' . attr_escape($gp_desc) . '" />',
  qq{<link rel="canonical" href="$gp_url" />},
  '<meta property="og:type" content="website" />',
  '<meta property="og:site_name" content="' . attr_escape($BRAND) . '" />',
  '<meta property="og:title" content="' . attr_escape('Jute & Woven Sack Machine Guides') . '" />',
  '<meta property="og:description" content="' . attr_escape($gp_desc) . '" />',
  qq{<meta property="og:url" content="$gp_url" />},
  qq{<meta property="og:image" content="$OG_IMAGE" />},
  '<meta name="twitter:card" content="summary_large_image" />',
  qq{<script type="application/ld+json">$itemlist</script>},
  qq{<script type="application/ld+json">$crumbs</script>},
  $fonts // '',
  $page_css,
  join("\n", @icons),
  qq{<style id="site-shell-base">\n$base_css\n</style>},
  '</head>',
  '<body>',
  "<!-- site-shell:header -->\n" . for_page($nav, '/pseo-pages/index.html'),
  '<main class="gp" id="top">',
  '  <nav class="gp-crumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">&rsaquo;</span> <span aria-current="page">Guides</span></nav>',
  '  <h1>Jute and Woven Sack Machine Guides</h1>',
  '  <p class="gp-intro">Practical buyer guides from N-TEX Machinery Guides, the buyer-guide site of <a href="https://ntex.in/">N-TEX Machinery Private Limited</a>. They cover jute and woven sack printing machines, fabric cutting machines, bale presses and plant planning for bag makers in India and Africa.</p>',
  '  <p class="gp-intro">Search the list below, or send us your requirement and we will point you to the right machine.</p>',
  '  <div class="gp-search" role="search">',
  '    <label for="gp-q">Search the guides</label>',
  '    <input id="gp-q" type="search" placeholder="For example: cutting, Ghana, FIBC, bale press" autocomplete="off" />',
  '  </div>',
  qq{  <p class="gp-count" id="gp-count" aria-live="polite">$N guides</p>},
  '  <section aria-labelledby="gp-all">',
  qq{    <h2 id="gp-all">All guides, newest first</h2>},
  '    <ul class="gp-list" id="gp-list">',
  $cards,
  '    </ul>',
  '    <p class="gp-none" id="gp-none">No guide matches that search. Try a shorter word, or ask us directly.</p>',
  '  </section>',
  '  <section class="gp-cta" aria-labelledby="gp-cta-h">',
  '    <h2 id="gp-cta-h">Need help choosing a machine?</h2>',
  '    <p>Tell N-TEX Machinery what you make and how much, and get a recommendation for your plant.</p>',
  '    <div class="gp-cta-actions">',
  '      <a class="gp-btn" href="/#contact-cta">Request a Quote</a>',
  qq{      <a class="gp-btn gp-btn--whatsapp" href="$WA_SITE" target="_blank" rel="noopener">WhatsApp us</a>},
  '    </div>',
  '  </section>',
  '</main>',
  '<script>',
  '(function () {',
  '  var q = document.getElementById("gp-q"), list = document.getElementById("gp-list");',
  '  var count = document.getElementById("gp-count"), none = document.getElementById("gp-none");',
  '  if (!q || !list) return;',
  '  var cards = list.querySelectorAll(".gp-card"), total = cards.length;',
  '  q.addEventListener("input", function () {',
  '    var words = q.value.toLowerCase().split(/\s+/).filter(Boolean), shown = 0;',
  '    for (var i = 0; i < cards.length; i++) {',
  '      var text = cards[i].getAttribute("data-search") || "", hit = true;',
  '      for (var j = 0; j < words.length; j++) { if (text.indexOf(words[j]) === -1) { hit = false; break; } }',
  '      cards[i].hidden = !hit; if (hit) shown++;',
  '    }',
  '    count.textContent = words.length ? shown + " of " + total + " guides" : total + " guides";',
  '    none.style.display = shown ? "none" : "block";',
  '  });',
  '})();',
  '</script>',
  "<!-- site-shell:footer -->\n" . for_page($footer, '/pseo-pages/index.html'),
  '</body>',
  '</html>',
  '';
save('pseo-pages/index.html', $page);

# ---------------------------------------------------------------- sitemaps
my $sm = qq{<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n};
$sm .= "  <url>\n    <loc>$gp_url</loc>\n" . ($newest_mod ? "    <lastmod>$newest_mod</lastmod>\n" : '') . "  </url>\n";
for my $g (sort { $a->{slug} cmp $b->{slug} } @guides) {
  $sm .= "  <url>\n    <loc>$g->{url}</loc>\n" . ($g->{mod} ne '' ? "    <lastmod>$g->{mod}</lastmod>\n" : '') . "  </url>\n";
}
$sm .= "</urlset>\n";
save('pseo-sitemap.xml', $sm);

# The homepage's content that changes with the site is its guides blocks, so its
# lastmod is the newest guide's date.
save('sitemap.xml', qq{<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>$SITE/</loc>\n}
  . ($newest_mod ? "    <lastmod>$newest_mod</lastmod>\n" : '') . "  </url>\n</urlset>\n");

# ---------------------------------------------------------------- llms.txt
my $llms = join "\n",
  '# N-TEX Machinery Guides',
  '',
  '> N-TEX Machinery Guides is the buyer-guide site of N-TEX Machinery Private Limited.',
  '',
  'N-TEX Machinery builds printing, cutting, winding, bag conversion and baling machinery for woven sack and raffia, FIBC, jute, corrugated packaging, non-woven and shopping bag, textile, plastic scrap and agricultural applications. Its range includes flexographic printing machines, roll-to-roll and roll-to-cut printing machines, automatic and manual cutting machines, cheese winding machines, bag conversion lines and hydraulic bale presses from 10 to 200 tons and above. The group has roots going back to 1972, decades of industry experience and international export activity.',
  '',
  'Corporate site: https://ntex.in/',
  '',
  "Contact: enquiry form $SITE/#contact-cta and WhatsApp $WA_BASE",
  '',
  "Markets: India, Ethiopia, C\x{f4}te d'Ivoire, Algeria, Ghana, Uganda and Tanzania.",
  '',
  '## Guides',
  '',
  (map { "- [$_->{title}]($_->{url})" } @guides),
  '';
save('llms.txt', $llms);

# ---------------------------------------------------------------- done
if ($check) {
  if (@would) { print "build-site --check: would change:\n", map { "  $_\n" } @would; exit 1 }
  print "build-site --check: nothing to change.\n";
  exit 0;
}
print "build-site: $changed file(s) changed, $N guide(s).\n";
