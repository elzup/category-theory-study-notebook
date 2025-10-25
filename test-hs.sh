#!/bin/bash

# Haskell テスト実行スクリプト

set -e

# 環境変数が設定されていない場合はデフォルト値を使用
CHAPTER_ID=${CHAPTER_ID:-chap1_category}

echo "🧪 Running Haskell tests for ${CHAPTER_ID}..."
echo ""

# テストファイルの存在確認
TEST_FILE="tests/${CHAPTER_ID}_test.hs"

if [ ! -f "$TEST_FILE" ]; then
  echo "❌ Error: Test file not found: $TEST_FILE"
  echo ""
  echo "Available test files:"
  ls -1 tests/*.hs 2>/dev/null || echo "  (none)"
  exit 1
fi

# runhaskell でテストを実行
runhaskell "$TEST_FILE"

echo ""
echo "✅ Haskell tests completed!"
