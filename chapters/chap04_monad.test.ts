/**
 * Chapter 4: Monad (モナド)
 *
 * ## 🎯 学習目標
 * - Monad の概念を理解する
 * - flatMap (bind) を実装する
 * - Monad の法則を検証する
 *
 * ## 📐 理論
 *
 * Monad は Applicative Functor を拡張した型コンストラクタ F:
 * - **pure**: A → F<A>
 * - **flatMap**: F<A> → (A → F<B>) → F<B>
 *
 * ### Monad の法則
 * 1. **左単位律**: flatMap(pure(a))(f) = f(a)
 * 2. **右単位律**: flatMap(fa)(pure) = fa
 * 3. **結合律**: flatMap(flatMap(fa)(f))(g) = flatMap(fa)(a => flatMap(f(a))(g))
 */

import { test } from 'node:test'
import assert from 'node:assert'

// ============================================
// 実装パート
// ============================================

export type Option<A> = { tag: 'Some'; value: A } | { tag: 'None' }

export const some = <A>(value: A): Option<A> => ({ tag: 'Some', value })
export const none = <A>(): Option<A> => ({ tag: 'None' })

/**
 * pure (Option)
 */
export const pureOption = <A>(a: A): Option<A> => {
  // TODO: 実装
  throw new Error('Not implemented')
}

/**
 * flatMap (Option)
 *
 * Option<A> と関数 (A → Option<B>) から Option<B> を作る
 */
export const flatMapOption =
  <A, B>(f: (a: A) => Option<B>) =>
  (fa: Option<A>): Option<B> => {
    // TODO: 実装
    throw new Error('Not implemented')
  }

// ============================================

/**
 * pure (Array)
 */
export const pureArray = <A>(a: A): A[] => {
  // TODO: 実装
  throw new Error('Not implemented')
}

/**
 * flatMap (Array)
 *
 * 各要素に関数を適用して、結果の配列を平坦化する
 */
export const flatMapArray =
  <A, B>(f: (a: A) => B[]) =>
  (fa: A[]): B[] => {
    // TODO: 実装
    throw new Error('Not implemented')
  }

// ============================================
// テストパート
// ============================================

const id = <A>(x: A): A => x

// Option のテスト
// ============================================

test('pureOption', () => {
  assert.deepStrictEqual(pureOption(42), some(42))
})

test('flatMapOption - Some', () => {
  const safeDivide =
    (x: number) =>
    (y: number): Option<number> =>
      y === 0 ? none() : some(x / y)

  const result = flatMapOption(safeDivide(10))(some(2))
  assert.deepStrictEqual(result, some(5))
})

test('flatMapOption - divide by zero', () => {
  const safeDivide =
    (x: number) =>
    (y: number): Option<number> =>
      y === 0 ? none() : some(x / y)

  const result = flatMapOption(safeDivide(10))(some(0))
  assert.deepStrictEqual(result, none())
})

test('flatMapOption - None', () => {
  const safeDivide =
    (x: number) =>
    (y: number): Option<number> =>
      y === 0 ? none() : some(x / y)

  const result = flatMapOption(safeDivide(10))(none<number>())
  assert.deepStrictEqual(result, none())
})

test('flatMapOption - 左単位律', () => {
  const f = (x: number) => some(x * 2)
  const a = 21

  const left = flatMapOption(f)(pureOption(a))
  const right = f(a)

  assert.deepStrictEqual(left, right)
})

test('flatMapOption - 右単位律', () => {
  const fa = some(42)

  const left = flatMapOption(pureOption)(fa)
  const right = fa

  assert.deepStrictEqual(left, right)
})

test('flatMapOption - 結合律', () => {
  const f = (x: number) => some(x * 2)
  const g = (x: number) => some(x + 1)
  const fa = some(3)

  const left = flatMapOption(g)(flatMapOption(f)(fa))
  const right = flatMapOption((a) => flatMapOption(g)(f(a)))(fa)

  assert.deepStrictEqual(left, right)
})

// Array のテスト
// ============================================

test('pureArray', () => {
  assert.deepStrictEqual(pureArray(42), [42])
})

test('flatMapArray - basic', () => {
  const duplicate = (x: number) => [x, x]
  const result = flatMapArray(duplicate)([1, 2, 3])
  assert.deepStrictEqual(result, [1, 1, 2, 2, 3, 3])
})

test('flatMapArray - empty', () => {
  const duplicate = (x: number) => [x, x]
  const result = flatMapArray(duplicate)([])
  assert.deepStrictEqual(result, [])
})

test('flatMapArray - return empty', () => {
  const alwaysEmpty = (_: number) => []
  const result = flatMapArray(alwaysEmpty)([1, 2, 3])
  assert.deepStrictEqual(result, [])
})

test('flatMapArray - 左単位律', () => {
  const f = (x: number) => [x, x * 2]
  const a = 3

  const left = flatMapArray(f)(pureArray(a))
  const right = f(a)

  assert.deepStrictEqual(left, right)
})

test('flatMapArray - 右単位律', () => {
  const fa = [1, 2, 3]

  const left = flatMapArray(pureArray)(fa)
  const right = fa

  assert.deepStrictEqual(left, right)
})

test('flatMapArray - 結合律', () => {
  const f = (x: number) => [x, x * 2]
  const g = (x: number) => [x, x + 1]
  const fa = [1, 2]

  const left = flatMapArray(g)(flatMapArray(f)(fa))
  const right = flatMapArray((a) => flatMapArray(g)(f(a)))(fa)

  assert.deepStrictEqual(left, right)
})
