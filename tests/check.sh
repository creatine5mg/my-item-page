#!/usr/bin/env bash
# Static checks for the one-page site. Run from repo root: bash tests/check.sh
set -u
fail=0
ok()  { echo "PASS  $1"; }
bad() { echo "FAIL  $1"; fail=1; }

ids=(product details pros cons review buy contact)
prev=0
for id in "${ids[@]}"; do
  grep -q "<section id=\"$id\"" index.html && ok "section #$id exists" || bad "section #$id missing"
  grep -q "href=\"#$id\"" index.html && ok "nav links to #$id" || bad "no link to #$id"
  line=$(grep -n "<section id=\"$id\"" index.html | cut -d: -f1)
  [ -n "$line" ] && [ "$line" -gt "$prev" ] && prev=$line || bad "#$id out of order"
done
grep -q "scroll-behavior: smooth" styles.css && ok "smooth scrolling on" || bad "smooth scrolling missing"
grep -q "scroll-margin-top" styles.css && ok "scroll-margin-top set" || bad "headings hidden under navbar"
grep -q "prefers-reduced-motion" styles.css && ok "reduced motion respected" || bad "no reduced-motion rule"
grep -qi "not affiliated" index.html && ok "disclaimer present" || bad "disclaimer missing"
n_ext=$(grep -o 'target="_blank"' index.html | wc -l)
n_safe=$(grep -o 'target="_blank" rel="noopener"' index.html | wc -l)
[ "$n_ext" -eq "$n_safe" ] && ok "external links use rel=noopener ($n_ext)" || bad "external link without noopener"
grep -qE '<img[^>]+src="https?://' index.html && bad "hotlinked image" || ok "no hotlinked images"
grep '<img' index.html | grep -vq 'alt=' && bad "img without alt" || ok "all images have alt"
exit $fail
