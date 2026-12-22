package Pseo;
# Shared helpers for the site pipeline scripts (guard-pseo.pl, normalize-pseo.pl,
# build-site.pl). Core Perl modules only, so it runs on GitHub's ubuntu runners
# and on Git for Windows' Perl without installing anything.
use strict;
use warnings;
use utf8;
use JSON::PP ();
use File::Basename qw(dirname);
use File::Spec;
use Exporter 'import';

our @EXPORT_OK = qw(
  $ROOT $PAGES_DIR $SITE $BRAND $BRAND_SUFFIX $ORG_ID $WA_NUMBER $WA_BASE $OG_IMAGE
  read_text write_text read_index write_index guide_slugs page_path
  html_escape attr_escape decode_entities visible_text
  get_title title_part get_meta get_h1 get_canonical main_html
  jsonld_blocks json_compact keyword_norm topic_words loud
  ntex_topics today_utc format_long_date $NOT_INDIA
);

our $ROOT = File::Spec->rel2abs(File::Spec->catdir(dirname(__FILE__), '..', '..'));
our $PAGES_DIR = File::Spec->catdir($ROOT, 'pseo-pages');
our $SITE = 'https://ntex.co.in';
our $BRAND = 'N-TEX Machinery Guides';
our $BRAND_SUFFIX = ' | N-TEX Machinery';
our $ORG_ID = 'https://ntex.co.in/#organization';
our $WA_NUMBER = '919156956437';
our $WA_BASE = "https://wa.me/$WA_NUMBER";
our $OG_IMAGE = 'https://ntex.co.in/assets/og-image.jpg';

# "manufacturer in <place>" for a place outside India (never allowed; use "supplier for <country>").
our $NOT_INDIA = qr/\bmanufacturer in (?:the )?(?:Ethiopia|Tanzania|Uganda|Ghana|Algeria|Brazil|Indonesia|USA|US|United States|America|Kenya|Nigeria|Africa|Ivory Coast|C\x{f4}te d.Ivoire)\b/i;

# ---------- files (keep each file's own line endings) ----------
sub read_text {
  my ($file) = @_;
  open my $fh, '<:raw', $file or die "Cannot read $file: $!\n";
  local $/;
  my $raw = <$fh>;
  close $fh;
  my $eol = ($raw =~ /\r\n/) ? "\r\n" : "\n";
  utf8::decode($raw);
  $raw =~ s/\r\n/\n/g;
  return wantarray ? ($raw, $eol) : $raw;
}

# Writes only when the content changes. Returns 1 if the file was written.
sub write_text {
  my ($file, $text, $eol) = @_;
  $eol //= "\n";
  my $out = $text;
  $out =~ s/\n/$eol/g if $eol ne "\n";
  utf8::encode($out);
  if (-e $file) {
    open my $in, '<:raw', $file or die "Cannot read $file: $!\n";
    local $/;
    my $old = <$in>;
    close $in;
    return 0 if defined $old && $old eq $out;
  }
  open my $fh, '>:raw', $file or die "Cannot write $file: $!\n";
  print $fh $out;
  close $fh;
  return 1;
}

# ---------- index.json (same layout as the publisher: 2-space indent, no final newline) ----------
my @KEY_ORDER = qw(slug path title keyword publishedAt);

sub read_index {
  my $file = File::Spec->catfile($PAGES_DIR, 'index.json');
  return [] unless -e $file;
  my $text = read_text($file);
  my $data = JSON::PP->new->decode($text);
  return ref $data eq 'ARRAY' ? $data : [];
}

sub write_index {
  my ($list) = @_;
  my $js = JSON::PP->new->allow_nonref;
  my @items;
  for my $e (@$list) {
    my %known = map { $_ => 1 } @KEY_ORDER;
    my @keys = ((grep { exists $e->{$_} } @KEY_ORDER), (sort grep { !$known{$_} } keys %$e));
    push @items, "  {\n" . join(",\n", map { '    ' . $js->encode($_) . ': ' . $js->encode($e->{$_}) } @keys) . "\n  }";
  }
  my $out = @items ? "[\n" . join(",\n", @items) . "\n]" : '[]';
  return write_text(File::Spec->catfile($PAGES_DIR, 'index.json'), $out, "\n");
}

sub guide_slugs {
  opendir my $dh, $PAGES_DIR or return ();
  my @s = sort map { s/\.html\z//r } grep { /\.html\z/ && $_ ne 'index.html' } readdir $dh;
  closedir $dh;
  return @s;
}

sub page_path { File::Spec->catfile($PAGES_DIR, "$_[0].html") }

# ---------- html text ----------
sub html_escape { my $s = shift // ''; $s =~ s/&/&amp;/g; $s =~ s/</&lt;/g; $s =~ s/>/&gt;/g; $s }
sub attr_escape { my $s = html_escape(shift); $s =~ s/"/&quot;/g; $s }

my %ENT = (amp => '&', lt => '<', gt => '>', quot => '"', apos => "'", nbsp => ' ', rsquo => "\x{2019}", lsquo => "\x{2018}",
           ldquo => "\x{201C}", rdquo => "\x{201D}", ndash => "\x{2013}", mdash => "\x{2014}", rarr => "\x{2192}", rsaquo => "\x{203A}",
           hellip => "\x{2026}", copy => "\x{A9}", uarr => "\x{2191}", times => "\x{D7}", deg => "\x{B0}", plusmn => "\x{B1}");
sub decode_entities {
  my $s = shift // '';
  $s =~ s/&#(\d+);/chr($1)/ge;
  $s =~ s/&#x([0-9a-fA-F]+);/chr(hex $1)/ge;
  $s =~ s/&([a-zA-Z]+);/exists $ENT{$1} ? $ENT{$1} : "&$1;"/ge;
  return $s;
}

sub visible_text {
  my $h = shift // '';
  $h =~ s/<(script|style|svg|template)\b.*?<\/\1>//gis;
  $h =~ s/<!--.*?-->//gs;
  $h =~ s/<[^>]+>/ /g;
  $h = decode_entities($h);
  $h =~ s/\x{2011}/-/g;
  $h =~ s/\s+/ /g;
  $h =~ s/^ | $//g;
  return $h;
}

sub get_title { my ($h) = @_; return $h =~ /<title>(.*?)<\/title>/s ? decode_entities($1) : '' }

sub title_part {
  my $t = shift // '';
  $t =~ s/\s*\|\s*N-TEX(?: Machinery(?: Guides)?)?\s*\z//;
  return $t;
}

sub get_meta { my ($h) = @_; return $h =~ /<meta name="description" content="([^"]*)"/ ? decode_entities($1) : '' }
sub get_h1 { my ($h) = @_; return $h =~ /<h1\b[^>]*>(.*?)<\/h1>/s ? visible_text($1) : '' }
sub get_canonical { my ($h) = @_; return $h =~ /<link rel="canonical" href="([^"]*)"/ ? $1 : '' }
sub main_html { my ($h) = @_; return $h =~ /<main class="pseo-generated-content[^"]*">(.*?)<\/main>/s ? $1 : '' }

# Returns [ [full_match, decoded_object_or_undef], ... ] for every JSON-LD script.
sub jsonld_blocks {
  my ($h) = @_;
  my @out;
  while ($h =~ /(<script type="application\/ld\+json">(.*?)<\/script>)/gs) {
    my ($full, $body) = ($1, $2);
    my $obj = eval { JSON::PP->new->decode($body) };
    push @out, [$full, $obj];
  }
  return @out;
}

# Compact JSON with a fixed key order: the given keys first, the rest sorted.
sub json_compact {
  my ($data, $order) = @_;
  my $js = JSON::PP->new->allow_nonref;
  my $enc;
  $enc = sub {
    my ($d) = @_;
    if (ref $d eq 'HASH') {
      my %rank; my $i = 0; $rank{$_} = $i++ for @{ $order || [] };
      my @k = sort { (exists $rank{$a} ? $rank{$a} : 1e6) <=> (exists $rank{$b} ? $rank{$b} : 1e6) || $a cmp $b } keys %$d;
      return '{' . join(',', map { $js->encode($_) . ':' . $enc->($d->{$_}) } @k) . '}';
    }
    return '[' . join(',', map { $enc->($_) } @$d) . ']' if ref $d eq 'ARRAY';
    return $js->encode($d);
  };
  my $s = $enc->($data);
  $s =~ s{</}{<\\/}g;   # never close the <script> early
  return $s;
}

# ---------- keywords and topics ----------
my %STOP = map { $_ => 1 } qw(a an the and or of for to in on with from by at into your you how what which why is are do does can
  vs versus guide guides buyers buyer buying best right choose choosing select selecting page pages n-tex ntex machinery india indian);
my %PLACE = map { $_ => 1 } qw(india ethiopia tanzania uganda ghana algeria brazil indonesia usa us america surat ahmedabad africa african
  ivory coast cote côte d'ivoire c te ivoire kenya nigeria);
my %SAME = (suppliers => 'supplier', manufacturer => 'supplier', manufacturers => 'supplier', exporter => 'supplier', exporters => 'supplier',
            dealer => 'supplier', dealers => 'supplier', supplier => 'supplier', flexographic => 'flexo', colour => 'color', colours => 'color', colors => 'color');

# Normalised keyword used for "same keyword" checks: lower case, singular,
# supplier/manufacturer/exporter as one word, in/for/to/from dropped.
sub keyword_norm {
  my $k = lc(shift // '');
  $k =~ s/&amp;|&/ and /g;
  $k =~ s/[^a-z0-9\x{e0}-\x{ff}\/ -]+/ /g;
  my @w;
  for my $w (split /[\s\/-]+/, $k) {
    next if $w eq '' || $w =~ /\A(?:in|for|to|from|a|an|the|and|of|with)\z/;
    $w = $SAME{$w} // $w;
    $w =~ s/(?<=[a-z]{3})(?:es|s)\z// unless $w =~ /(?:ss|us|is)\z/;
    next if grep { $_ eq $w } @w;   # "exporter ... supplier" counts once
    push @w, $w;
  }
  return join ' ', @w;
}

# Meaningful words for "same topic" checks: stop words and place names dropped.
sub topic_words {
  my $k = lc(shift // '');
  $k =~ s/[^a-z0-9\x{e0}-\x{ff} -]+/ /g;
  my %seen;
  my @w;
  for my $w (split /[\s-]+/, $k) {
    next if $w eq '' || $STOP{$w} || $PLACE{$w} || length($w) < 2;
    $w = $SAME{$w} // $w;
    $w =~ s/(?<=[a-z]{3})(?:es|s)\z// unless $w =~ /(?:ss|us|is)\z/;
    push @w, $w unless $seen{$w}++;
  }
  return @w;
}

# ntex.in product pages (Part 4 table; every URL fetched and returned 200 on 2026-12-22).
# Each entry: [ name, url, regex matching a mention in running text ].
sub ntex_topics {
  my $bags = qr/(?:bags?|sacks?)/i;
  return (
    ['jute flexo', 'https://ntex.in/jute-bags-flexographic-printing-machine.php',
      qr/\b(?:jute|hessian|gunny|canvas)(?:\s*(?:\/|and|&amp;)\s*(?:jute|hessian|gunny|canvas))?\s+$bags\s+(?:flexographic\s+|flexo\s+)?printing\s+machines?\b|\b(?:jute|hessian|gunny|canvas)\s+(?:flexographic|flexo)\s+printing\s+machines?\b/i],
    ['woven sack flexo', 'https://ntex.in/woven-sacks-hdpe-pp-woven-bags-flexographic-printing-machine.php',
      qr/\b(?:(?:HDPE\s*\/\s*PP|HDPE|PP|BOPP\s+laminated)\s+)?woven\s+$bags\s+(?:flexographic\s+|flexo\s+)?printing\s+machines?\b/i],
    ['roll to roll', 'https://ntex.in/woven-sacks-hdpe-pp-online-roll-to-roll-cut-flexographic-printing-machine.php',
      qr/\broll[- ]to[- ](?:roll|cut)(?:\s*\/\s*(?:roll[- ]to[- ])?cut)?\s+(?:flexographic\s+|flexo\s+)?print(?:ing|er)(?:\s+machines?)?\b/i],
    ['FIBC sheeted', 'https://ntex.in/fibcs-sheetfed-flexographic-printing-machine.php',
      qr/\bFIBC\s+(?:sheeted|sheet-fed|sheetfed)\s+(?:flexographic\s+|flexo\s+)?printing(?:\s+machines?)?\b/i],
    ['woven sack automatic cutting', 'https://ntex.in/woven-sacks-automatic-cutting-machine.php',
      qr/\bautomatic\s+(?:woven\s+sack\s+|fabric\s+)?cutting\s+machines?\b/i],
    ['woven sack manual cutting', 'https://ntex.in/woven-sacks-manual-cutting-machine.php',
      qr/\bmanual\s+(?:woven\s+sack\s+|fabric\s+)?cutting\s+machines?\b/i],
    ['cutting stand', 'https://ntex.in/woven-sacks-cutting-stand.php',
      qr/\b(?:woven\s+sacks?\s+)?cutting\s+stands?\b/i],
    ['FIBC wide width', 'https://ntex.in/fibcs-wide-width-fabfic-cutting-machine.php',
      qr/\b(?:FIBC\s+)?wide[- ]width\s+(?:FIBC\s+)?fabric\s+cutting(?:\s+machines?)?\b|\bspout[- ]making(?:\s+arrangement)?\b/i],
    ['FIBC belt', 'https://ntex.in/fibcs-belt-cutting-machine.php',
      qr/\b(?:FIBC\s+)?(?:belt|webbing)\s+cutting(?:\s+machines?)?\b/i],
    ['jute guillotine', 'https://ntex.in/jute-fabric-guillotine-cutting-machine.php',
      qr/\bguillotine\s+(?:fabric\s+)?cutt(?:ing|er)(?:\s+machines?)?\b/i],
    ['jute rotary', 'https://ntex.in/jute-fabric-cutting-machine-rotary.php',
      qr/\brotary\s+(?:fabric\s+)?cutt(?:ing|er)(?:\s+machines?)?\b/i],
    ['jute stitching', 'https://ntex.in/jute-bags-stitching-machine-hemming.php',
      qr/\b(?:jute\s+bags?\s+)?(?:stitching|hemming)\s+machines?\b/i],
    ['jute bale press', 'https://ntex.in/jute-heavy-duty-jute-bags-bale-press.php',
      qr/\bjute\s+bags?\s+bal(?:e|ing)\s+press(?:es)?\b|\bheavy[- ]duty\s+(?:jute\s+)?(?:bags?\s+)?bal(?:e|ing)\s+press(?:es)?\b/i],
    ['hydraulic bale press', 'https://ntex.in/woven-sacks-bags-hydraulic-bale-press.php',
      qr/\bhydraulic\s+bale\s+press(?:es)?\b/i],
    ['bag conversion line', 'https://ntex.in/woven-sacks-automatic-bag-conversion-line.php',
      qr/(?<!jute\s)\b(?:automatic\s+)?bag\s+conversion\s+lines?\b/i],
    ['cheese winder', 'https://ntex.in/woven-sacks-high_speed_mag_cheese_winder.php',
      qr/\b(?:magnetic\s+)?cheese\s+winde(?:rs?|ing\s+machines?)\b/i],
    ['kraft sheet-fed flexo', 'https://ntex.in/corrugation-kraft-paper-sheetfed-flexographic-printing-machine.php',
      qr/\bkraft\s+paper\s+(?:sheet-?fed|sheetfed)\s+(?:flexographic\s+|flexo\s+)?print(?:ing|er)(?:\s+machines?)?\b/i],
    ['corrugated board flexo', 'https://ntex.in/corrugation-board-flexographic-printing-machine.php',
      qr/\bcorrugat(?:ed|ion)\s+board\s+(?:flexographic|flexo)\s+print(?:ing|er)(?:\s+machines?)?\b/i],
    ['kraft reel to sheet', 'https://ntex.in/corrugation-kraft-paper-reel-to-sheet-cutting-machine.php',
      qr/\bkraft\s+paper\s+reel[- ]to[- ]sheet\s+cutt(?:ing|er)(?:\s+machines?)?\b/i],
    ['non-woven flexo', 'https://ntex.in/non-woven-sheet-bags-flexographic-printing-machine.php',
      qr/\bnon[- ]woven\s+(?:sheet\s*\/\s*bags?|sheets?|bags?)\s+(?:flexographic|flexo)\s+print(?:ing|er)(?:\s+machines?)?\b/i],
    ['non-woven D-cut offset', 'https://ntex.in/non-woven-d-cut-bag-offset-printing-machine.php',
      qr/\b(?:non[- ]woven\s+)?D-cut\s+bags?\s+offset\s+print(?:ing|er)(?:\s+machines?)?\b/i],
    ['wide width paper', 'https://ntex.in/paper-bag-printing-machine.php',
      qr/\bwide[- ]width\s+paper\s+print(?:ing|er)(?:\s+machines?)?\b/i],
    ['water-based ink', 'https://ntex.in/water_based_ink.php', qr/\bwater[- ]based\s+(?:flexo\s+)?inks?\b/i],
    ['solvent-based ink', 'https://ntex.in/solvent_based_ink.php', qr/\bsolvent[- ]based\s+(?:flexo\s+)?inks?\b/i],
    ['hermetic bags', 'https://ntex.in/Hermetic_Bags.php', qr/\bhermetic\s+(?:storage\s+)?bags?\b/i],
    ['container liners', 'https://ntex.in/Container_Liners.php', qr/\bcontainer\s+liners?\b/i],
  );
}

# ---------- misc ----------
sub today_utc {
  return $ENV{PSEO_TODAY} if ($ENV{PSEO_TODAY} // '') =~ /\A\d{4}-\d{2}-\d{2}\z/;
  my @t = gmtime();
  return sprintf '%04d-%02d-%02d', $t[5] + 1900, $t[4] + 1, $t[3];
}

my @MONTHS = qw(January February March April May June July August September October November December);
sub format_long_date {
  my ($d) = @_;
  return '' unless ($d // '') =~ /\A(\d{4})-(\d{2})-(\d{2})/;
  return sprintf '%d %s %d', $3 + 0, $MONTHS[$2 - 1], $1;
}

# A warning that is hard to miss: console, GitHub annotation and job summary.
sub loud {
  my ($msg) = @_;
  my $line = $msg; $line =~ s/[\r\n]+/ /g;
  print STDERR "WARNING: $line\n";
  if ($ENV{GITHUB_ACTIONS}) {
    my $esc = $line; $esc =~ s/%/%25/g;
    print "::warning::$esc\n";
    if (my $sum = $ENV{GITHUB_STEP_SUMMARY}) {
      if (open my $fh, '>>:encoding(UTF-8)', $sum) { print $fh "- :warning: $line\n"; close $fh }
    }
  }
}

1;
