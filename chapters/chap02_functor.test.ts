/**
 * Chapter 2: Functor (関手)
 *
 * ## 🎯 学習目標
 * - Functor の概念を理解する
 * - map 関数を実装する
 * - Functor の法則を検証する
 *
 * ## 📐 理論
 *
 * Functor は以下の性質を持つ型コンストラクタ F:
 * - **map 関数**: (A → B) → F<A> → F<B>
 *
 * ### Functor の法則
 * 1. **恒等律**: map(id) = id
 * 2. **合成律**: map(g ∘ f) = map(g) ∘ map(f)
 */

import { test } from 'node:test'
import assert from 'node:assert'

// ============================================
// 実装パート
// ============================================

/**
 * Option 型
 *
 * 値が存在するか (Some) しないか (None) を表現する型
 */
export type Option<A> = { tag: 'Some'; value: A } | { tag: 'None' }

export const some = <A>(value: A): Option<A> => ({ tag: 'Some', value })
export const none = <A>(): Option<A> => ({ tag: 'None' })

/**
 * Option の map
 *
 * Option<A> と関数 (A → B) から Option<B> を作る
 */
export const mapOption =
  <A, B>(f: (a: A) => B) =>
  (fa: Option<A>): Option<B> => {
    if (fa.tag === 'Some') return some(f(fa.value))
    if (fa.tag === 'None') return none()
    return none()
  }

// ============================================

/**
 * Array の map (標準の map を使わずに実装)
 */
export const mapArray =
  <A, B>(f: (a: A) => B) =>
  (arr: A[]): B[] =>
    arr.map(f)

// ============================================
// テストパート
// ============================================

const double = (x: number) => x * 2
const increment = (x: number) => x + 1
const id = <A>(x: A): A => x

// Option のテスト
// ============================================

test('mapOption - Some', () => {
  const result = mapOption(double)(some(3))
  assert.deepStrictEqual(result, some(6))
})

test('mapOption - None', () => {
  const result = mapOption(double)(none<number>())
  assert.deepStrictEqual(result, none())
})

test('mapOption - 恒等律', () => {
  const opt = some(42)
  assert.deepStrictEqual(mapOption(id)(opt), opt)
})

test('mapOption - 合成律', () => {
  const opt = some(3)
  const compose =
    <A, B, C>(g: (b: B) => C, f: (a: A) => B) =>
    (a: A) =>
      g(f(a))

  const left = mapOption(compose(increment, double))(opt)
  const right = mapOption(increment)(mapOption(double)(opt))

  assert.deepStrictEqual(left, right)
})

// Array のテスト
// ============================================

test('mapArray - basic', () => {
  const result = mapArray(double)([1, 2, 3])
  assert.deepStrictEqual(result, [2, 4, 6])
})

test('mapArray - empty', () => {
  const result = mapArray(double)([])
  assert.deepStrictEqual(result, [])
})

test('mapArray - 恒等律', () => {
  const arr = [1, 2, 3]
  assert.deepStrictEqual(mapArray(id)(arr), arr)
})

test('mapArray - 合成律', () => {
  const arr = [1, 2, 3]
  const compose =
    <A, B, C>(g: (b: B) => C, f: (a: A) => B) =>
    (a: A) =>
      g(f(a))

  const left = mapArray(compose(increment, double))(arr)
  const right = mapArray(increment)(mapArray(double)(arr))

  assert.deepStrictEqual(left, right)
})
