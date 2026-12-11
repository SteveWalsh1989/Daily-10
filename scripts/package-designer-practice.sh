#!/bin/sh
set -eu

project=examples/designer-studio-booking
screenshots=public/screenshots/product-designer
archive=$(pwd)/public/practice/designer-studio-booking.zip
staging=$(mktemp -d)
trap 'rm -rf "$staging"' EXIT

pack=$staging/designer-studio-booking
skill=$pack/.claude/skills/design-review
mkdir -p "$pack/evidence" "$pack/screens" "$skill"
cp "$project"/README.md "$project"/index.html "$project"/studio.css "$project"/studio.js "$pack/"
cp "$project"/evidence/*.md "$pack/evidence/"
cp "$project"/skill/SKILL.md "$skill/"
cp "$screenshots"/baseline-start.png "$pack/screens/S-01-baseline-start.png"
cp "$screenshots"/baseline-selection.png "$pack/screens/S-02-baseline-selection.png"
cp "$screenshots"/baseline-conflict.png "$pack/screens/S-03-baseline-conflict.png"
cp "$screenshots"/recovery-conflict.png "$pack/screens/S-04-recovery-conflict.png"
cp "$screenshots"/new-time-confirmation.png "$pack/screens/S-05-new-time-confirmation.png"
cp "$screenshots"/original-time-confirmation.png "$pack/screens/S-06-original-time-confirmation.png"
cp "$screenshots"/recovery-mobile.png "$pack/screens/S-07-recovery-mobile.png"

(
  cd "$staging"
  zip -q -X -r designer-studio-booking.zip designer-studio-booking
)
mv "$staging/designer-studio-booking.zip" "$archive"
