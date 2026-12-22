#!/usr/bin/env perl
# guard-pseo.pl — runs FIRST in the Site Pipeline. It looks at the commits in
# this push (BEFORE..HEAD) and:
#
#  1. Protects existing guides. If a commit by the pSEO publisher ("fropel")
#     modified an existing pseo-pages/<slug>.html, the file and its index.json
#     entry are restored from BEFORE. New files are allowed. If a commit by
#     someone else also changed that file in this push, nothing is restored
#     (that would undo their edit); the guard only warns.
#  2. Checks NEW guides:
#     - same keyword as an existing guide   -> <!-- DUPLICATE-KEYWORD: slug -->
#     - >= 60% of its meaningful title/keyword words shared with an existing
#       guide                               -> <!-- DUPLICATE-TOPIC: slug -->
#     The page stays live either way: the guard never forwards, noindexes,
#     deletes or rewrites the text of anything.
#     - warns (no fix) on a title over 60 characters, a meta description
#       outside 140-155 characters or equal to another guide's, a
#       "manufacturer in <country>" phrase outside India, or a topic that
#       matches no N-TEX product on ntex.in.
#
# Every warning goes to the console, a ::warning:: annotation and the job
# summary (see Pseo::loud).
#
# Usage: perl scripts/guard-pseo.pl [--before=SHA] [--head=SHA] [--publisher=NAME]
#   BEFORE defaults to $GUARD_BEFORE (the workflow passes github.event.before).
#   Without a usable BEFORE (first push, manual run) only the checks on files
#   that are new since HEAD~1 run, and nothing is restored.
use strict;
use warnings;
use utf8;
use FindBin qw($Bin);
use lib "$Bin/lib";
use JSON::PP ();
use Pseo qw(
  $ROOT read_text write_text read_index write_index guide_slugs page_path
  decode_entities visible_text get_title title_part get_meta get_h1 main_html
  keyword_norm topic_words ntex_topics loud
);

binmode STDOUT, ':encoding(UTF-8)';
binmode STDERR, ':encoding(UTF-8)';

my %opt = (before => $ENV{GUARD_BEFORE} // '', head => 'HEAD', publisher => $ENV{PSEO_PUBLISHER} // 'fropel');
for (@ARGV) {
  if (/\A--(before|head|publisher)=(.*)\z/) { $opt{$1} = $2 }
  else { die "Unknown argument: $_\n" }
}

sub git { my $cmd = shift; my $out = `git -C "$ROOT" $cmd 2>/dev/null`; return wantarray ? split(/\n/, $out // '') : ($out // '') }
sub sha_ok { my $s = shift // ''; return $s ne '' && $s !~ /\A0+\z/ && git("cat-file -e $s^{commit}") eq '' && $? == 0 }

my $before = $opt{before};
my $restore_ok = 1;
unless (sha_ok($before)) {
  print "guard-pseo: no usable BEFORE commit ('$before'); comparing with HEAD~1 and restoring nothing.\n";
  $before = sha_ok('HEAD~1') ? 'HEAD~1' : '';
  $restore_ok = 0;
}
my $head = $opt{head};
my $pub = lc $opt{publisher};

my (%new, %restored);

if ($before ne '') {
  # ---------------------------------------------------------------- 1. protect existing guides
  my %by_pub;      # file => [commits by the publisher that modified it]
  my %by_other;    # file => 1 if someone else also changed it
  for my $line (git(qq{log --no-merges --format=%x01%H%x09%an%x09%ae --name-status $before..$head -- pseo-pages})) {
    state_line($line, \%by_pub, \%by_other);
  }
  for my $f (sort keys %by_pub) {
    my ($slug) = $f =~ m{\Apseo-pages/([^/]+)\.html\z} or next;
    next if $slug eq 'index';
    next unless git("cat-file -e $before:$f") eq '' && $? == 0;    # did not exist before: new file, allowed
    my $who = join ', ', @{ $by_pub{$f} };
    if (!$restore_ok) { loud("guard: the publisher modified existing guide $f ($who), but there is no BEFORE commit to restore it from"); next }
    if ($by_other{$f}) { loud("guard: the publisher modified existing guide $f ($who), but another author also changed it in this push, so it was NOT restored; check it by hand"); next }
    my $old = git("show $before:$f");
    open my $fh, '>:raw', "$ROOT/$f" or die "Cannot write $f: $!\n";
    print $fh $old; close $fh;
    $restored{$slug} = 1;
    loud("guard: RESTORED $f from $before: the publisher ($who) modified an existing guide. Existing guides are edited by hand only.");
  }
  if (%restored) {
    my $old_index = eval { JSON::PP->new->utf8->decode(scalar git("show $before:pseo-pages/index.json")) } || [];
    my %old = map { $_->{slug} => $_ } grep { ref $_ eq 'HASH' && $_->{slug} } @$old_index;
    my $index = read_index();
    my $changed = 0;
    for my $e (@$index) {
      next unless ref $e eq 'HASH' && $restored{ $e->{slug} // '' } && $old{ $e->{slug} };
      my $o = JSON::PP->new->canonical->encode($old{ $e->{slug} });
      next if JSON::PP->new->canonical->encode($e) eq $o;
      %$e = %{ $old{ $e->{slug} } };
      $changed = 1;
      loud("guard: restored the index.json entry of $e->{slug} from $before");
    }
    write_index($index) if $changed;
  }

  # new guides in this push
  for my $line (git(qq{diff --name-status --no-renames $before $head -- pseo-pages})) {
    my ($st, $f) = split /\t/, $line;
    next unless ($st // '') eq 'A' && $f =~ m{\Apseo-pages/([^/]+)\.html\z} && $1 ne 'index';
    $new{$1} = 1 if -e "$ROOT/$f";
  }
}

sub state_line {
  my ($line, $by_pub, $by_other) = @_;
  our ($cur_sha, $cur_is_pub);
  if ($line =~ /\A\x01(\S+)\t([^\t]*)\t(.*)\z/) {
    ($cur_sha, $cur_is_pub) = (substr($1, 0, 7), (index(lc "$2 $3", $pub) >= 0));
    return;
  }
  return unless $line =~ /\A(M|T)\t(pseo-pages\/\S+\.html)\z/ || $line =~ /\A(A|D)\t(pseo-pages\/\S+\.html)\z/;
  my ($st, $f) = ($1, $2);
  if ($cur_is_pub) { push @{ $by_pub->{$f} }, $cur_sha if $st eq 'M' || $st eq 'T' }
  else { $by_other->{$f} = 1 }
}

# ---------------------------------------------------------------- 2. checks on new guides
if (%new) {
  my $index = read_index();
  my %entry = map { $_->{slug} => $_ } grep { ref $_ eq 'HASH' && $_->{slug} } @$index;
  my (%kw, %words, %meta, %html);
  for my $s (guide_slugs()) {
    my ($h) = read_text(page_path($s));
    $html{$s} = $h;
    my $title = decode_entities(title_part(get_title($h)));
    my $kw = $entry{$s}{keyword} // '';
    $kw = $title ne '' ? $title : decode_entities(get_h1($h)) if $kw eq '';
    $kw{$s} = keyword_norm($kw);
    $words{$s} = [ topic_words("$title $kw") ];
    push @{ $meta{ decode_entities(get_meta($h)) } }, $s;
  }
  my @old = grep { !$new{$_} } guide_slugs();
  my @product = map { $_->[2] } ntex_topics();
  my $PRODUCT_WORD = qr/\b(?:jute|hessian|gunny|woven|sacks?|raffia|fibc|bulk bag|jumbo bag|flexo\w*|printing|printer|cutting|cutter|bale|baling|winder|winding|conversion|kraft|corrugat\w*|non-woven|paper bag|d-cut|ink|hermetic|liner|stitching|hemming)\b/i;

  for my $s (sort keys %new) {
    my $h = $html{$s} // next;
    my $marks = '';
    # duplicate keyword
    if ($kw{$s} ne '') {
      my ($dup) = grep { $kw{$_} eq $kw{$s} } @old;
      if ($dup) {
        loud("guard: NEW guide $s has the same keyword as $dup ('$kw{$s}'). It stays live; a DUPLICATE-KEYWORD note was added. Re-topic or remove it by hand.");
        $marks .= "<!-- DUPLICATE-KEYWORD: $dup -->\n" unless $h =~ /<!-- DUPLICATE-KEYWORD: /;
      }
    }
    # duplicate topic
    my @mine = @{ $words{$s} };
    if (@mine) {
      my ($best, $best_r, $best_j) = ('', 0, 0);
      for my $o (@old) {
        my %w = map { $_ => 1 } @{ $words{$o} };
        my $shared = grep { $w{$_} } @mine;
        my $r = $shared / @mine;
        # tie-break: the closest normalised keyword (it keeps the place name)
        my %k = map { $_ => 1 } split / /, $kw{$o};
        my %m = map { $_ => 1 } split / /, $kw{$s};
        my $ks = grep { $k{$_} } keys %m;
        my $j = $ks ? $ks / (keys(%m) + keys(%k) - $ks) : 0;
        ($best, $best_r, $best_j) = ($o, $r, $j) if $r > $best_r || ($r == $best_r && $j > $best_j);
      }
      if ($best_r >= 0.6) {
        loud(sprintf "guard: NEW guide %s shares %d%% of its topic words with %s. It stays live; a DUPLICATE-TOPIC note was added.", $s, $best_r * 100, $best);
        $marks .= "<!-- DUPLICATE-TOPIC: $best -->\n" unless $h =~ /<!-- DUPLICATE-TOPIC: /;
      }
    }
    if ($marks ne '') {
      my ($cur, $eol) = read_text(page_path($s));
      $cur =~ s{(<head\b[^>]*>\n?)}{$1$marks} or $cur = $marks . $cur;
      write_text(page_path($s), $cur, $eol);
    }
    # warnings only
    my $title = decode_entities(get_title($h));
    loud(sprintf "guard: NEW guide %s has a %d-character title (standard: 60 or fewer)", $s, length $title) if length $title > 60;
    my $meta = decode_entities(get_meta($h));
    loud(sprintf "guard: NEW guide %s has a %d-character meta description (standard: 140-155)", $s, length $meta) if length($meta) < 140 || length($meta) > 155;
    loud("guard: NEW guide $s has the same meta description as " . join(', ', grep { $_ ne $s } @{ $meta{$meta} })) if @{ $meta{$meta} } > 1;
    my $text = visible_text(main_html($h) // '') . ' ' . $title;
    loud("guard: NEW guide $s says \"manufacturer in <country>\" for a country outside India") if $text =~ $Pseo::NOT_INDIA;
    my $topic = $title . ' ' . decode_entities(get_h1($h)) . ' ' . ($entry{$s}{keyword} // '');
    loud("guard: NEW guide $s matches no N-TEX product on ntex.in; check the topic") unless $topic =~ $PRODUCT_WORD || grep { $topic =~ $_ } @product;
  }
}

printf "guard-pseo: %d existing guide(s) restored, %d new guide(s) checked.\n", scalar(keys %restored), scalar(keys %new);
