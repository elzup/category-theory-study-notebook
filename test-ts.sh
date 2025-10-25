#!/bin/bash

# TypeScript テスト実行スクリプト

set -e

# 環境変数が設定されていない場合はデフォルト値を使用
CHAPTER_ID=${CHAPTER_ID:-chap1_category}

echo "🧪 Running TypeScript tests for ${CHAPTER_ID}..."
echo ""

# テストファイルの存在確認
TEST_FILE="tests/${CHAPTER_ID}_test.ts"

if [ ! -f "$TEST_FILE" ]; then
  echo "❌ Error: Test file not found: $TEST_FILE"
  echo ""
  echo "Available test files:"
  ls -1 tests/*.ts 2>/dev/null || echo "  (none)"
  exit 1
fi

# Deno でテストを実行
deno test "$TEST_FILE"

echo ""
echo "✅ TypeScript tests completed!"
