#!/bin/sh
# list top-level names in an episode story.js that clash with engine globals
grep -oE "^(const|let|function) [A-Za-z_][A-Za-z0-9_]*" engine/story-template.html | awk '{print $2}' | sort -u > /tmp/_g.txt
for f in "$@"; do grep -oE "^(const|let|function) [A-Za-z_][A-Za-z0-9_]*|^const [A-Za-z_][A-Za-z0-9_]*=|;const [A-Za-z_][A-Za-z0-9_]*=" "$f" | sed -E 's/^;?(const|let|function) //; s/=$//' | sort -u | comm -12 - /tmp/_g.txt | sed "s#^#$f: #"; done
