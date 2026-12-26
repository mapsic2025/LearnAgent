#!/usr/bin/env bash
# Deploy only built files, keeping the existing gh-pages history.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
test "$(git branch --show-current)" = main
if [[ -n "$(git status --porcelain)" ]]; then
  echo '请先提交或移开工作区的改动。' >&2
  exit 1
fi
git fetch origin main
test "$(git rev-parse HEAD)" = "$(git rev-parse FETCH_HEAD)" || {
  echo '请先同步 main 与 origin/main。' >&2
  exit 1
}
npm ci
npm run build
python3 scripts/check.py
dist=docs/.vitepress/dist
# An isolated index prevents source files from entering the published tree.
temp=$(mktemp -d)
trap 'rm -f "$temp/index"; rmdir "$temp"' EXIT
export GIT_INDEX_FILE="$temp/index"
git --work-tree="$dist" add -f --all
tree=$(git write-tree)
git cat-file -e "$tree:index.html"
args=()
if [[ -n "$(git ls-remote --heads origin refs/heads/gh-pages)" ]]; then
  git fetch origin gh-pages
  parent=$(git rev-parse FETCH_HEAD)
  if [[ "$(git rev-parse "$parent^{tree}")" = "$tree" ]]; then
    echo '静态文件没有变化。'
    exit 0
  fi
  args=(-p "$parent")
fi
commit=$(git commit-tree "$tree" "${args[@]}" -m "Publish LearnAgent from $(git rev-parse --short HEAD)")
git push origin "$commit:refs/heads/gh-pages"
