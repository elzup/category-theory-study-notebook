/**
 * Chapter 1: 圏の基本 (Category Basics)
 *
 * ## 🎯 学習目標
 * - 恒等射 (Identity) と合成 (Composition) を実装する
 * - 圏の法則（結合律・単位律）を理解する
 * - TypeScript で圏論の基礎を体験する
 *
 * ## 📐 理論
 *
 * 圏 (Category) は以下で構成される：
 * - **対象 (Objects)**: A, B, C, ...
 * - **射 (Morphisms)**: f: A → B
 * - **合成 (Composition)**: f: A → B と g: B → C に対して g ∘ f: A → C
 * - **恒等射 (Identity)**: 各対象 A に対して id_A: A → A
 *
 * ### 圏の法則
 * 1. **結合律**: h ∘ (g ∘ f) = (h ∘ g) ∘ f
 * 2. **単位律**: f ∘ id = f = id ∘ f
 */

import { test } from 'node:test'
import assert from 'node:assert'

// ============================================
// 実装パート
// ============================================

/**
 * 恒等射 (Identity)
 *
 * すべての型 A に対して、入力をそのまま返す関数。
 */
export const id = <A>(x: A): A => {
  // TODO: 実装
  throw new Error('Not implemented')
}

// ============================================

/**
 * 合成 (Composition)
 *
 * 2つの関数 f: A → B と g: B → C を合成して、
 * 新しい関数 g ∘ f: A → C を作る。
 */
export const compose =
  <A, B, C>( // TODO: 型パラメータを追加
    g: (b: B) => C, // TODO: 戻り値の型を修正
    f: (a: A) => B
  ) =>
  (a: A): C => {
    // TODO: 実装
    throw new Error('Not implemented')
  }

// ============================================

/**
 * パイプ (Pipe)
 *
 * compose の逆順版。左から右に関数を適用する。
 * pipe(f, g)(x) = g(f(x))
 */
export const pipe =
  <A, B, C>(f: (a: A) => B, g: (b: B) => C) =>
  (a: A): C => {
    // TODO: 実装
    throw new Error('Not implemented')
  }

// ============================================
// テストパート
// ============================================

// id のテスト
// ============================================

test('id - number', () => {
  assert.strictEqual(id(42), 42)
})

test('id - string', () => {
  assert.strictEqual(id('hello'), 'hello')
})

test('id - boolean', () => {
  assert.strictEqual(id(true), true)
})

// ============================================
// compose のテスト
// ============================================

const double = (x: number): number => x * 2
const increment = (x: number): number => x + 1
const triple = (x: number): number => x * 3

test('compose - double then increment', () => {
  // (3 * 2) + 1 = 7
  assert.strictEqual(compose(increment, double)(3), 7)
})

test('compose - increment then double', () => {
  // (3 + 1) * 2 = 8
  assert.strictEqual(compose(double, increment)(3), 8)
})

// ============================================
// pipe のテスト
// ============================================

test('pipe - double then increment', () => {
  // (3 * 2) + 1 = 7
  assert.strictEqual(pipe(double, increment)(3), 7)
})

test('pipe - increment then double', () => {
  // (3 + 1) * 2 = 8
  assert.strictEqual(pipe(increment, double)(3), 8)
})

// ============================================
// 法則の検証
// ============================================

test('単位律 - f ∘ id = f = id ∘ f', () => {
  const result1 = double(5)
  const result2 = compose(double, id)(5)
  const result3 = compose(id, double)(5)

  assert.strictEqual(result1, result2)
  assert.strictEqual(result2, result3)
})

test('結合律 - h ∘ (g ∘ f) = (h ∘ g) ∘ f', () => {
  const left = compose(compose(triple, increment), double)(2)
  const right = compose(triple, compose(increment, double))(2)

  assert.strictEqual(left, right)
  assert.strictEqual(left, 15) // ((2 * 2) + 1) * 3 = 15
})
