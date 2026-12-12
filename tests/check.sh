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
grep -q "prefers-color-scheme: dark" styles.css && ok "dark mode tokens" || bad "no dark mode"
grep -qi "not affiliated" index.html && ok "disclaimer present" || bad "disclaimer missing"
n_ext=$(grep -o 'target="_blank"' index.html | wc -l)
n_safe=$(grep -o 'target="_blank" rel="noopener"' index.html | wc -l)
[ "$n_ext" -eq "$n_safe" ] && ok "external links use rel=noopener ($n_ext)" || bad "external link without noopener"
n_img=$(perl -0ne 'print scalar(() = /<img\b/g)' index.html)
n_alt=$(perl -0ne 'print scalar(() = /<img\b[^>]*\balt="[^"]+"/g)' index.html)
[ "$n_img" -eq "$n_alt" ] && ok "all images have alt ($n_img)" || bad "img without alt"

n_remote=$(grep -oE '<img[^>]*src="https?://' index.html | wc -l)
[ "$(grep -c 'data-fallback=' index.html)" -ge "$n_remote" ] && ok "remote images have a fallback ($n_remote)" || bad "remote image without fallback"
grep -qi "CC BY-SA" index.html && ok "photo license credited" || bad "photo credit missing"
grep -q $'—\|–' index.html && bad "em/en dash in page" || ok "no em dashes"

todos=$(grep -rn "TODO: verify" index.html script.js styles.css | wc -l)
echo "INFO  $todos open 'TODO: verify' item(s):"
grep -rn "TODO: verify" index.html script.js styles.css | sed 's/^/        /'
exit $fail
