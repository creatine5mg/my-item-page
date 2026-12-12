#!/usr/bin/env bash
# Static checks on the source. Run from repo root: bash tests/check.sh
set -u
fail=0
ok()  { echo "PASS  $1"; }
bad() { echo "FAIL  $1"; fail=1; }
src="app components lib"

ids=(product details pros cons review buy contact)
for id in "${ids[@]}"; do
  grep -rq "id=\"$id\"" $src && ok "section #$id exists" || bad "section #$id missing"
  grep -q "\"$id\"" lib/data.ts && ok "nav links to #$id" || bad "no nav entry for #$id"
done
grep -q "scroll-behavior: smooth" app/globals.css && ok "smooth scrolling on" || bad "smooth scrolling missing"
grep -q "scroll-margin-top" app/globals.css && ok "scroll-margin-top set" || bad "headings hidden under navbar"
grep -q "prefers-reduced-motion" app/globals.css && ok "reduced motion (CSS)" || bad "no reduced-motion CSS"
grep -rq "useReducedMotion\|prefers-reduced-motion: no-preference" components && ok "reduced motion (JS animations)" || bad "JS animations ignore reduced motion"
grep -rqi "not affiliated" components && ok "disclaimer present" || bad "disclaimer missing"
all=$(find $src -name '*.tsx' -o -name '*.ts' | xargs cat)
n_ext=$(printf '%s' "$all" | perl -0ne 'print scalar(() = /target="_blank"/g)')
n_safe=$(printf '%s' "$all" | perl -0ne 'print scalar(() = /target="_blank"\s*rel="noopener"/g)')
[ "$n_ext" -eq "$n_safe" ] && ok "external links use rel=noopener ($n_ext)" || bad "external link without noopener"
n_img=$(printf '%s' "$all" | perl -0ne 'print scalar(() = /<(?:motion\.)?img\b/g)')
n_alt=$(printf '%s' "$all" | perl -0ne 'print scalar(() = /<(?:motion\.)?img\b[^>]*?\balt=/gs)')
[ "$n_alt" -ge "$n_img" ] && ok "all images have alt ($n_img)" || bad "img without alt"
grep -rq $'—\|–' $src && bad "em/en dash in copy" || ok "no em dashes"
grep -q 'output: "export"' next.config.ts && ok "static export for GitHub Pages" || bad "not a static export"

todos=$(grep -rn "TODO: verify" $src | wc -l)
echo "INFO  $todos open 'TODO: verify' item(s):"
grep -rn "TODO: verify" $src | sed 's/^/        /'
exit $fail
