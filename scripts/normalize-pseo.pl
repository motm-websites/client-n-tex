#!/usr/bin/env perl
# normalize-pseo.pl — brings every guide in pseo-pages/ to the site standard.
#
# Runs in the "Site Pipeline" workflow after `node scripts/sync-site-shell.mjs`
# and before build-site.pl. For every pseo-pages/<slug>.html (not index.html):
#   - title: adds " | N-TEX Machinery" when the whole title still fits in 60
#     characters (otherwise only warns; it never rewrites title words)
#   - head: og/twitter tags in one marked block; Article JSON-LD author,
#     publisher, headline, dates; FAQPage JSON-LD rebuilt from the visible FAQs;
#     BreadcrumbList JSON-LD
#   - page: breadcrumb "Home › Guides › <title>" and "Updated: <date>" in the
#     hero; ONE CTA block with "Request a Quote" + "WhatsApp us"; ONE "Related
#     guides" block (4 links, balanced so every guide gets >= 3 inbound links);
#     the first mention of up to 3 N-TEX products linked to their ntex.in page
#   - dates: datePublished = the file's first commit (index.json publishedAt
#     follows); dateModified moves to today only when the visible title, meta,
#     H1 or body text changed since the last run (tracked by a content hash).
# It never rewrites body text, title words, the H1 or the meta description.
# It writes a file only when its content changes, so a second run changes 0 files.
#
# Usage: perl scripts/normalize-pseo.pl [--only=step,step] [--check]
#   steps: title head schema hero cta related links images dates
#   --check  report what would change, write nothing, exit 1 if anything would.
#   --pages=slug,slug  normalize only these guides (the related step still reads all).
use strict;
use warnings;
use utf8;
use FindBin qw($Bin);
use lib "$Bin/lib";
use Digest::MD5 qw(md5_hex);
use JSON::PP ();
use Pseo qw(
  $ROOT $SITE $BRAND $BRAND_SUFFIX $ORG_ID $WA_BASE $OG_IMAGE
  read_text write_text read_index write_index guide_slugs page_path
  html_escape attr_escape decode_entities visible_text
  get_title title_part get_meta get_h1 get_canonical main_html
  jsonld_blocks json_compact topic_words loud ntex_topics today_utc format_long_date $NOT_INDIA
);

binmode STDOUT, ':encoding(UTF-8)';
binmode STDERR, ':encoding(UTF-8)';

my %only;
my %pages;
my $check = 0;
for (@ARGV) {
  if (/\A--only=(.+)\z/) { $only{$_} = 1 for split /,/, $1 }
  elsif (/\A--pages=(.+)\z/) { $pages{$_} = 1 for split /,/, $1 }
  elsif ($_ eq '--check') { $check = 1 }
  else { die "Unknown argument: $_\n" }
}
sub step { !%only || $only{ $_[0] } }

my $TODAY = today_utc();
my $ORG = { '@type' => 'Organization', '@id' => $ORG_ID, 'name' => $BRAND };
my $MAX_NTEX_LINKS = 3;
my $RELATED_N = 4;
my $MIN_INBOUND = 3;

my @slugs = guide_slugs();
my $index = read_index();
my %entry = map { $_->{slug} => $_ } grep { ref $_ eq 'HASH' && $_->{slug} } @$index;

my (%html, %eol);
for my $s (@slugs) { ($html{$s}, $eol{$s}) = read_text(page_path($s)) }

# ---------------------------------------------------------------- dates from git
my %first_commit;
my $shallow = `git -C "$ROOT" rev-parse --is-shallow-repository 2>/dev/null`;
$shallow = defined $shallow && $shallow =~ /true/;
if (step('dates')) {
  if ($shallow) {
    loud('normalize-pseo: shallow clone, so datePublished is left as it is (use fetch-depth: 0).');
  } else {
    my $log = `git -C "$ROOT" log --diff-filter=A --no-renames --format=%x01%aI --name-only -- pseo-pages 2>/dev/null`;
    my $date;
    for my $line (split /\n/, $log // '') {
      if ($line =~ /\A\x01(.+)\z/) { $date = iso_utc($1); next }
      next unless $date && $line =~ m{\Apseo-pages/([^/]+)\.html\z};
      $first_commit{$1} = $date;   # git log is newest first: the last one seen is the first add
    }
  }
}

sub iso_utc {
  my ($iso) = @_;
  return undef unless $iso =~ /\A(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d):(\d\d)(Z|([+-])(\d\d):?(\d\d))\z/;
  require Time::Local;
  my $t = Time::Local::timegm($6, $5, $4, $3, $2 - 1, $1);
  $t -= ($8 eq '+' ? 1 : -1) * ($9 * 3600 + $10 * 60) if $7 ne 'Z';
  my @g = gmtime $t;
  return sprintf '%04d-%02d-%02dT%02d:%02d:%02dZ', $g[5] + 1900, $g[4] + 1, $g[3], $g[2], $g[1], $g[0];
}

# ---------------------------------------------------------------- page facts
my (%title, %h1, %sister, %body_links);
for my $s (@slugs) {
  my $h = $html{$s};
  $title{$s} = title_part(get_title($h));
  $h1{$s} = get_h1($h);
  my $m = main_html($h);
  if ($m =~ /<p class="pseo-sister"[^>]*>(.*?)<\/p>/s) {
    my $p = $1;
    $sister{$s} = $1 if $p =~ m{/pseo-pages/([a-z0-9-]+)\.html};
  }
  my $body = $m;
  $body =~ s/<section class="pseo-related-pages".*?<\/section>//gs;
  $body =~ s/<nav class="pseo-breadcrumb".*?<\/nav>//gs;
  $body =~ s/<aside class="pseo-aside".*?<\/aside>//gs;
  my %l;
  while ($body =~ m{href="(?:https://ntex\.co\.in)?/pseo-pages/([a-z0-9-]+)\.html(?:#[^"]*)?"}g) { $l{$1} = 1 if $1 ne $s }
  $body_links{$s} = \%l;
}
my %is_guide = map { $_ => 1 } @slugs;

# ---------------------------------------------------------------- related guides
my %related;
if (step('related')) {
  my (%tags, %words);
  for my $s (@slugs) {
    my $text = lc join ' ', $s, ($entry{$s}{keyword} // ''), ($entry{$s}{title} // ''), $title{$s};
    $tags{$s} = { map { $_ => 1 } topic_tags($text) };
    $words{$s} = { map { $_ => 1 } topic_words($text) };
  }
  my %score;
  for my $a (@slugs) {
    for my $b (@slugs) {
      next if $a eq $b;
      my $sc = 0;
      for my $t (keys %{ $tags{$a} }) {
        next unless $tags{$b}{$t};
        $sc += $t =~ /\Acountry:/ ? 6 : $t =~ /\Aproduct:/ ? 4 : 2;
      }
      $sc += grep { $words{$b}{$_} } keys %{ $words{$a} };
      $sc += 3 if ($sister{$a} // '') eq $b || ($sister{$b} // '') eq $a;
      $score{$a}{$b} = $sc;
    }
  }
  my %inbound;
  for my $s (@slugs) { $inbound{$_}++ for grep { $is_guide{$_} } keys %{ $body_links{$s} } }
  my %rel = map { $_ => [] } @slugs;
  my %has = map { $_ => {} } @slugs;
  my $links = sub { my ($s, $t) = @_; $body_links{$s}{$t} || $has{$s}{$t} };
  # Phase A: give every guide at least $MIN_INBOUND inbound links, from its most related sources.
  for my $round (1 .. $MIN_INBOUND) {
    for my $t (sort { ($inbound{$a} // 0) <=> ($inbound{$b} // 0) || $a cmp $b } @slugs) {
      next if ($inbound{$t} // 0) >= $MIN_INBOUND;
      my ($best) = sort { $score{$b}{$t} <=> $score{$a}{$t} || $a cmp $b }
                   grep { $_ ne $t && @{ $rel{$_} } < $RELATED_N && !$links->($_, $t) } @slugs;
      next unless $best;
      push @{ $rel{$best} }, $t; $has{$best}{$t} = 1; $inbound{$t}++;
    }
  }
  # Phase B: fill the remaining slots: most related first, then the Sister page.
  for my $s (@slugs) {
    my @cand = sort { $score{$s}{$b} <=> $score{$s}{$a} || $a cmp $b } grep { $_ ne $s } @slugs;
    my $sis = $sister{$s} && $is_guide{ $sister{$s} } ? $sister{$s} : undef;
    my $want_sis = $sis && !$has{$s}{$sis};
    for my $t (@cand) {
      last if @{ $rel{$s} } >= $RELATED_N - ($want_sis ? 1 : 0);
      next if $has{$s}{$t} || $body_links{$s}{$t} || (defined $sis && $t eq $sis);
      push @{ $rel{$s} }, $t; $has{$s}{$t} = 1;
    }
    if ($want_sis && @{ $rel{$s} } < $RELATED_N) { push @{ $rel{$s} }, $sis; $has{$s}{$sis} = 1 }
    for my $t (@cand) {   # tiny sites: allow guides already linked in the body
      last if @{ $rel{$s} } >= $RELATED_N;
      next if $has{$s}{$t};
      push @{ $rel{$s} }, $t; $has{$s}{$t} = 1;
    }
    my @list = @{ $rel{$s} };
    my @main = sort { $score{$s}{$b} <=> $score{$s}{$a} || $a cmp $b } grep { !defined $sis || $_ ne $sis } @list;
    push @main, $sis if defined $sis && grep { $_ eq $sis } @list;
    $related{$s} = \@main;
  }
}

sub topic_tags {
  my ($t) = @_;
  my @tags;
  my %country = (ethiopia => qr/ethiopia/, tanzania => qr/tanzania/, uganda => qr/uganda/, ghana => qr/ghana/,
                 ivorycoast => qr/ivory[- ]coast|c(?:ô|o|-)te[- ]d[- ']?ivoire|c-te-d-ivoire/, algeria => qr/algeria/,
                 brazil => qr/brazil/, indonesia => qr/indonesia/, usa => qr/\busa\b|united states/, africa => qr/africa/);
  for my $c (sort keys %country) { push @tags, "country:$c" if $t =~ $country{$c} }
  my %product = (jute => qr/\bjute|hessian|gunny/, woven => qr/woven|\bpp\b|hdpe|raffia|bopp/, fibc => qr/fibc|jumbo|bulk bag/,
                 nonwoven => qr/non[- ]woven|d-cut/, kraft => qr/kraft|corrugat|paper/, cutting => qr/cutting|cutter|reel[- ]to[- ]sheet|guillotine|rotary/,
                 printing => qr/print|flexo/, bale => qr/bale|baling/, ink => qr/\bink/, winder => qr/winder|winding/,
                 stitching => qr/stitch|hemming/, conversion => qr/conversion|bcs/);
  for my $p (sort keys %product) { push @tags, "product:$p" if $t =~ $product{$p} }
  my %angle = (coffee => qr/coffee/, cocoa => qr/cocoa/, cashew => qr/cashew|nut/, grain => qr/grain|pulses|rice|sugar|flour|sesame/,
               price => qr/price|cost|investment|profitab/, export => qr/export|import|shipping/, colour => qr/colou?r|multicolou?r/,
               maintenance => qr/maintenance|problem|troubleshoot|training/, business => qr/business|start/, screen => qr/screen/);
  for my $g (sort keys %angle) { push @tags, "angle:$g" if $t =~ $angle{$g} }
  return @tags;
}

# ---------------------------------------------------------------- per page
my ($changed, @would, %meta_seen) = (0);
for my $s (@slugs) { $meta_seen{ get_meta($html{$s}) }++ }
my $index_changed = 0;

for my $s (@slugs) {
  next if %pages && !$pages{$s};
  my $h = $html{$s};
  my $orig = $h;
  my $canonical = get_canonical($h) || "$SITE/pseo-pages/$s.html";
  warn_standard($s, $h, $canonical);

  # --- title suffix (never rewrites title words)
  if (step('title')) {
    my $t = get_title($h);
    my $part = title_part($t);
    my $want = $part . $BRAND_SUFFIX;
    if ($t ne $want) {
      if (length($want) <= 60) { $h =~ s{<title>.*?</title>}{'<title>' . html_escape($want) . '</title>'}se }
      else { loud("$s: title part is " . length($part) . " characters, so \"$BRAND_SUFFIX\" does not fit in 60; shorten the title by hand") }
    }
  }
  my $tpart = title_part(get_title($h));
  my $meta = get_meta($h);
  my $h1 = get_h1($h);

  # --- dates and the content hash
  my ($art_full, $art) = (undef, undef);
  for my $b (jsonld_blocks($h)) { if ($b->[1] && ref $b->[1] eq 'HASH' && ($b->[1]{'@type'} // '') eq 'Article') { ($art_full, $art) = @$b; last } }
  my $dp = $art ? $art->{datePublished} : undef;
  my $dm = $art ? $art->{dateModified} : undef;
  my $hash = content_hash($h, $tpart, $meta, $h1);
  my ($stored) = $h =~ /<!-- pseo-content-hash: ([0-9a-f]{32}) -->/;
  if (step('dates')) {
    $dp = $first_commit{$s} if $first_commit{$s};
    $dp //= $entry{$s}{publishedAt} if $entry{$s};
    $dm = $TODAY if defined $stored && $stored ne $hash;
    $dm //= $dp;
    $dm = $dp if defined $dm && defined $dp && substr($dm, 0, 10) lt substr($dp, 0, 10);
    if ($entry{$s} && defined $dp && ($entry{$s}{publishedAt} // '') ne $dp) {
      my $old = $entry{$s}{publishedAt} // '';
      my $new = $dp =~ /T/ ? $dp : "${dp}T00:00:00Z";
      $new =~ s/Z\z/.000Z/ if $new =~ /:\d\dZ\z/;
      if ($old ne $new) { $entry{$s}{publishedAt} = $new; $index_changed = 1 }
    }
  }
  my $updated = defined $dm ? substr($dm, 0, 10) : undef;

  # --- head: og/twitter block + hash
  if (step('head')) {
    $h =~ s{[ \t]*<meta (?:property="og:[^"]*"|name="twitter:[^"]*")[^>]*>\n?}{}g;
    $h =~ s{[ \t]*<!-- pseo-meta:start -->.*?<!-- pseo-meta:end -->\n?}{}s;
    $h =~ s{[ \t]*<!-- pseo-content-hash: [0-9a-f]+ -->\n?}{}g;
    my $block = join "\n",
      '<!-- pseo-meta:start -->',
      '<meta property="og:type" content="article" />',
      '<meta property="og:site_name" content="' . attr_escape($BRAND) . '" />',
      '<meta property="og:title" content="' . attr_escape($tpart) . '" />',
      '<meta property="og:description" content="' . attr_escape($meta) . '" />',
      '<meta property="og:url" content="' . attr_escape($canonical) . '" />',
      '<meta property="og:image" content="' . attr_escape($OG_IMAGE) . '" />',
      '<meta name="twitter:card" content="summary_large_image" />',
      "<!-- pseo-content-hash: $hash -->",
      '<!-- pseo-meta:end -->';
    if ($h =~ m{<link rel="canonical"[^>]*>\n?}) { $h =~ s{(<link rel="canonical"[^>]*>\n?)}{$1$block\n} }
    else { $h =~ s{</head>}{$block\n</head>} }
  }

  # --- JSON-LD: Article, FAQPage, BreadcrumbList
  if (step('schema')) {
    my @blocks = jsonld_blocks($h);
    my %new_art = (
      '@context' => 'https://schema.org', '@type' => 'Article',
      headline => ($h1 ne '' ? $h1 : $tpart), description => $meta,
      author => $ORG, publisher => $ORG, mainEntityOfPage => $canonical, image => $OG_IMAGE,
    );
    $new_art{datePublished} = $dp if defined $dp;
    $new_art{dateModified} = $dm if defined $dm;
    if ($art) { for my $k (keys %$art) { $new_art{$k} //= $art->{$k} } }
    my @order = ('@context', '@type', qw(headline description datePublished dateModified author publisher mainEntityOfPage image));
    my $art_tag = '<script type="application/ld+json">' . json_compact(\%new_art, [ @order, '@id', 'name' ]) . '</script>';
    my @faqs = visible_faqs($h);
    my $faq_tag = @faqs ? '<script type="application/ld+json">' . json_compact({
      '@context' => 'https://schema.org', '@type' => 'FAQPage',
      mainEntity => [ map { { '@type' => 'Question', name => $_->[0], acceptedAnswer => { '@type' => 'Answer', text => $_->[1] } } } @faqs ],
    }, [ '@context', '@type', 'name', 'acceptedAnswer', 'text', 'mainEntity' ]) . '</script>' : '';
    my $bc_tag = '<script type="application/ld+json">' . json_compact({
      '@context' => 'https://schema.org', '@type' => 'BreadcrumbList',
      itemListElement => [
        { '@type' => 'ListItem', position => 1, name => 'Home', item => "$SITE/" },
        { '@type' => 'ListItem', position => 2, name => 'Guides', item => "$SITE/pseo-pages/" },
        { '@type' => 'ListItem', position => 3, name => $tpart, item => $canonical },
      ],
    }, [ '@context', '@type', 'position', 'name', 'item', 'itemListElement' ]) . '</script>';
    # remove every Article/FAQPage/BreadcrumbList block, then write ours where the first one was
    my $anchor;
    for my $b (@blocks) {
      my $type = ($b->[1] && ref $b->[1] eq 'HASH') ? ($b->[1]{'@type'} // '') : '';
      next unless $type =~ /\A(?:Article|FAQPage|BreadcrumbList)\z/;
      my $q = quotemeta $b->[0];
      if (!defined $anchor) { $h =~ s/$q/\x{1}JSONLD\x{1}/; $anchor = 1 }
      else { $h =~ s/[ \t]*$q\n?// }
    }
    my $all = join "\n", grep { $_ ne '' } $art_tag, $faq_tag, $bc_tag;
    if ($anchor) { $h =~ s/\x{1}JSONLD\x{1}/$all/ }
    else { $h =~ s{(<!-- pseo-meta:end -->\n)}{$1$all\n} or $h =~ s{</head>}{$all\n</head>} }
  }

  # --- main content blocks
  if ($h =~ /(<main class="pseo-generated-content[^"]*">)(.*?)(<\/main>)/s) {
    my ($open, $m, $close) = ($1, $2, $3);

    if (step('hero')) {
      $m =~ s{[ \t]*<nav class="pseo-breadcrumb".*?</nav>\n?}{}gs;
      $m =~ s{[ \t]*<p class="pseo-updated".*?</p>\n?}{}gs;
      my $crumb = '<nav class="pseo-breadcrumb" aria-label="Breadcrumb"><a href="' . "$SITE/" . '">Home</a> <span aria-hidden="true">&rsaquo;</span> '
        . '<a href="/pseo-pages/">Guides</a> <span aria-hidden="true">&rsaquo;</span> <span aria-current="page">' . html_escape($tpart) . '</span></nav>';
      my $upd = defined $updated
        ? '<p class="pseo-updated">Updated: <time datetime="' . $updated . '">' . format_long_date($updated) . '</time></p>' : '';
      $m =~ s{(<h1\b[^>]*>.*?</h1>)}{$crumb\n    $1} ;
      $m =~ s{(</h1>)}{$1\n    $upd} if $upd;
    }

    if (step('cta')) {
      my @ctas = $m =~ /(<section class="pseo-cta".*?<\/section>)/gs;
      if (@ctas > 1) { my $first = 1; $m =~ s{(\s*)(<section class="pseo-cta".*?</section>)}{$first-- > 0 ? "$1$2" : ''}gse }
      my $wa = $WA_BASE . '?text=' . uri_component("Hello, I'm enquiring about: " . ($h1 ne '' ? $h1 : $tpart));
      my $actions = '<div class="pseo-cta-actions"><a class="pseo-cta-button" href="/#contact-cta">Request a Quote</a> '
        . '<a class="pseo-cta-button pseo-cta-button--whatsapp" href="' . attr_escape($wa) . '" target="_blank" rel="noopener">WhatsApp us</a></div>';
      if ($m =~ /<section class="pseo-cta"/) {
        $m =~ s{(<section class="pseo-cta".*?</section>)}{
          my $sec = $1;
          $sec =~ s{\s*<div class="pseo-cta-actions">.*?</div>}{}s;
          $sec =~ s{\s*<a class="pseo-cta-button[^"]*"[^>]*>.*?</a>}{}gs;
          $sec =~ s{\s*</section>\z}{\n      $actions\n    </section>};
          $sec;
        }se;
      } else {
        my $sec = qq{<section class="pseo-cta">\n      <h2>Discuss your requirement with N-TEX Machinery</h2>\n      <p>Share your material, size and output target, and the team will suggest a suitable machine configuration.</p>\n      $actions\n    </section>};
        $m =~ s{(</div></div></div>\s*)\z}{\n    $sec$1} or $m .= "\n    $sec\n";
      }
    }

    if (step('related') && $related{$s}) {
      my $items = join "\n", map {
        my $t = $title{$_} ne '' ? $title{$_} : ($entry{$_}{title} // $_);
        qq{        <li style="margin:0 0 0.5rem;line-height:1.5;"><a href="/pseo-pages/$_.html">} . html_escape($t) . '</a></li>'
      } @{ $related{$s} };
      my $block = qq{<section class="pseo-related-pages">\n      <h2>Related guides</h2>\n      <ul style="margin:0;padding-left:1.25rem;">\n$items\n      </ul>\n    </section>};
      $m =~ s{\s*<section class="pseo-related-pages".*?</section>}{}gs;
      $m =~ s{(<section class="pseo-cta")}{$block\n\n    $1} or $m =~ s{(</div></div></div>\s*)\z}{\n    $block$1};
    }

    if (step('links')) { $m = add_ntex_links($s, $m) }

    # images in the article load lazily (the header logo is outside <main>)
    if (step('images')) {
      $m =~ s{<img\b(?![^>]*\bloading=)}{<img loading="lazy"}g;
      $m =~ s{<img\b(?![^>]*\bdecoding=)}{<img decoding="async"}g;
    }

    $h =~ s{<main class="pseo-generated-content[^"]*">.*?</main>}{$open$m$close}s;
  } else {
    loud("$s: no <main class=\"pseo-generated-content\"> found; page left as it is");
  }

  # the publisher's plain <style> blocks in <head>: drop comments and extra
  # whitespace (styles with an id, and the header/footer styles that
  # sync-site-shell.mjs copies in, are left exactly as they are)
  if (step('css')) {
    $h =~ s{(<head\b[^>]*>)(.*?)(</head>)}{ my ($o, $hd, $c) = ($1, $2, $3); $hd =~ s{<style\b([^>]*)>(.*?)</style>}{$1 eq '' ? '<style>' . min_css($2) . '</style>' : "<style$1>$2</style>"}gse; "$o$hd$c" }se;
  }

  # store the hash of the content as it is now (visible text is unchanged by the steps above)
  $hash = content_hash($h, title_part(get_title($h)), get_meta($h), get_h1($h));
  $h =~ s{<!-- pseo-content-hash: [0-9a-f]{32} -->}{<!-- pseo-content-hash: $hash -->};

  if ($h ne $orig) {
    if ($check) { push @would, "pseo-pages/$s.html" }
    elsif (write_text(page_path($s), $h, $eol{$s})) { $changed++; print "normalized: pseo-pages/$s.html\n" }
  }
}

if ($index_changed) {
  if ($check) { push @would, 'pseo-pages/index.json' }
  elsif (write_index($index)) { $changed++; print "normalized: pseo-pages/index.json (publishedAt from first commit)\n" }
}

if ($check) {
  print @would ? "Would change " . scalar(@would) . " file(s):\n" . join('', map { "  $_\n" } @would) : "normalize-pseo: nothing to change.\n";
  exit(@would ? 1 : 0);
}
print "normalize-pseo: $changed file(s) changed, " . scalar(@slugs) . " guide(s) checked.\n";

# ---------------------------------------------------------------- helpers
sub uri_component {
  my $s = shift;
  utf8::encode($s);
  $s =~ s/([^A-Za-z0-9\-_.!~*()])/sprintf('%%%02X', ord $1)/ge;
  return $s;
}

sub visible_faqs {
  my ($h) = @_;
  my $m = main_html($h);
  my @out;
  while ($m =~ /<details class="faq-item"[^>]*>(.*?)<\/details>/gs) {
    my $d = $1;
    my ($q) = $d =~ /<summary[^>]*>(.*?)<\/summary>/s;
    my ($a) = $d =~ /<div class="faq-answer"[^>]*>(.*)<\/div>/s;
    next unless defined $q && defined $a;
    push @out, [ visible_text($q), visible_text($a) ];
  }
  return @out;
}

# Conservative CSS tidy: removes comments and collapses whitespace outside
# strings; never removes a space inside a selector (so "a :hover" keeps its
# meaning). Idempotent.
sub min_css {
  my ($css) = @_;
  my ($out, $buf) = ("", "");
  my $flush = sub {
    $buf =~ s/\s+/ /g;
    $buf =~ s/\s*([{};])\s*/$1/g;
    $buf =~ s/;+\}/}/g;
    $out .= $buf; $buf = "";
  };
  for my $t (split m{(/\*.*?\*/|"(?:\\.|[^"\\])*"|\x27(?:\\.|[^\x27\\])*\x27)}s, $css) {
    next if $t =~ m{\A/\*};                                 # comment: dropped
    if ($t =~ /\A["\x27]/) { $flush->(); $out .= $t; next }  # string literal: kept as is
    $buf .= $t;
  }
  $flush->();
  $out =~ s/^\s+|\s+$//g;
  return $out;
}

# Hash of what a reader sees as the guide's own content: title words, meta, H1
# and the article text, without the generated blocks. Lower-cased so casing
# fixes do not count as an edit.
sub content_hash {
  my ($h, $tpart, $meta, $h1) = @_;
  my $m = main_html($h);
  $m =~ s/<div class="pseo-hero">.*?<\/div>//s;
  $m =~ s/<aside class="pseo-aside".*?<\/aside>//gs;
  $m =~ s/<section class="pseo-(?:related-pages|cta)".*?<\/section>//gs;
  my $text = join "\n", $tpart, $meta, $h1, visible_text($m);
  $text =~ s/N-TEX industrial machinery solutions/N-TEX Machinery solutions/g;
  $text = lc $text;
  utf8::encode($text);
  return md5_hex($text);
}

# Link the first mention of up to $MAX_NTEX_LINKS N-TEX products to ntex.in,
# only in the article sections (never headings, the breadcrumb, FAQ questions,
# Related guides or the CTA). Topics named in the page title come first.
sub add_ntex_links {
  my ($s, $m) = @_;
  my @topics = ntex_topics();
  my %have = map { $_ => 1 } $m =~ m{href="(https://ntex\.in/[^"#?]+)"}g;
  my $count = scalar keys %have;
  return $m if $count >= $MAX_NTEX_LINKS;
  my $key = lc join ' ', $title{$s}, $h1{$s}, ($entry{$s}{keyword} // '');
  # find the first mention of every topic not linked yet: [position, topic]
  my @sections;
  while ($m =~ /<section class="pseo-section">.*?<\/section>/gs) { push @sections, [ $-[0], $+[0] ] }
  my @found;
  for my $tp (@topics) {
    next if $have{ $tp->[1] };
    my $pos = first_mention($m, \@sections, $tp->[2]);
    push @found, [ $pos, $tp ] if defined $pos;
  }
  my @ranked = sort {
    (title_hit($b->[1], $key) <=> title_hit($a->[1], $key)) || ($a->[0] <=> $b->[0])
  } @found;
  my @pick = grep { defined } @ranked[0 .. ($MAX_NTEX_LINKS - $count - 1)];
  # apply from the end so earlier positions stay valid
  for my $p (sort { $b->[0] <=> $a->[0] } @pick) {
    my ($pos, $tp) = @$p;
    my $rest = substr($m, $pos);
    if ($rest =~ /\A($tp->[2])/) {
      my $txt = $1;
      substr($m, $pos, length $txt) = '<a href="' . $tp->[1] . '">' . $txt . '</a>';
    }
  }
  return $m;
}

sub title_hit {
  my ($tp, $key) = @_;
  return $key =~ $tp->[2] ? 1 : 0;
}

# Position of the first match of $re in running text inside the given sections,
# skipping headings, links and tags.
sub first_mention {
  my ($m, $sections, $re) = @_;
  for my $sec (@$sections) {
    my ($from, $to) = @$sec;
    my $chunk = substr($m, $from, $to - $from);
    my $depth_a = 0; my $depth_h = 0;
    while ($chunk =~ /(<[^>]+>)|([^<]+)/g) {
      my ($tag, $text) = ($1, $2);
      my $at = $-[0];
      if (defined $tag) {
        if ($tag =~ m{\A<a\b}i) { $depth_a++ } elsif ($tag =~ m{\A</a>}i) { $depth_a-- if $depth_a }
        elsif ($tag =~ m{\A<h[1-6]\b}i) { $depth_h++ } elsif ($tag =~ m{\A</h[1-6]>}i) { $depth_h-- if $depth_h }
        next;
      }
      next if $depth_a || $depth_h;
      if ($text =~ $re) { return $from + $at + $-[0] }
    }
  }
  return undef;
}

# Warn (never fix) when a guide misses the editorial standard.
sub warn_standard {
  my ($s, $h, $canonical) = @_;
  my $meta = get_meta($h);
  my $ml = length $meta;
  loud("$s: meta description is $ml characters (standard: 140-155)") if $ml < 140 || $ml > 155;
  loud("$s: meta description is the same as another guide's") if $meta_seen{$meta} && $meta_seen{$meta} > 1;
  loud("$s: title is a question (standard: a statement)") if title_part(get_title($h)) =~ /\?/;
  my $h1n = () = $h =~ /<h1\b/g;
  loud("$s: $h1n <h1> elements (standard: exactly one)") if $h1n != 1;
  my $faqs = () = main_html($h) =~ /<details class="faq-item"/g;
  loud("$s: $faqs FAQs (standard: 4-5)") if $faqs < 4 || $faqs > 5;
  my $concl = () = main_html($h) =~ /<h2[^>]*>\s*Conclusion\s*<\/h2>/gi;
  loud("$s: $concl conclusion blocks (standard: exactly one)") if $concl != 1;
  loud("$s: canonical is not self ($canonical)") if $canonical ne "$SITE/pseo-pages/$s.html";
  loud("$s: says \"manufacturer in\" a place outside India") if visible_text(main_html($h)) =~ $NOT_INDIA;
}
