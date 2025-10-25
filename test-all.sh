#!/bin/bash

# 全テスト実行スクリプト（TypeScript + Haskell）

set -e

# 環境変数が設定されていない場合はデフォルト値を使用
CHAPTER_ID=${CHAPTER_ID:-chap1_category}

echo "======================================"
echo "🧪 Running all tests for ${CHAPTER_ID}"
echo "======================================"
echo ""

# TypeScript テストを実行
./test-ts.sh

echo ""
echo "--------------------------------------"
echo ""

# Haskell テストを実行
./test-hs.sh

echo ""
echo "======================================"
echo "✅ All tests passed!"
echo "======================================"
