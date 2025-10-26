/**
 * Chapter 3: Applicative Functor (適用関手)
 *
 * ## 🎯 学習目標
 * - Applicative Functor の概念を理解する
 * - pure と ap 関数を実装する
 * - Applicative の法則を検証する
 *
 * ## 📐 理論
 *
 * Applicative Functor は Functor を拡張した型コンストラクタ F:
 * - **pure**: A → F<A>
 * - **ap**: F<A → B> → F<A> → F<B>
 *
 * ### Applicative の法則
 * 1. **恒等律**: ap(pure(id))(fa) = fa
 * 2. **合成律**: ap(ap(ap(pure(compose))(fgh))(fg))(fa) = ap(fgh)(ap(fg)(fa))
 * 3. **準同型**: ap(pure(f))(pure(x)) = pure(f(x))
 * 4. **交換**: ap(ff)(pure(x)) = ap(pure(f => f(x)))(ff)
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
 *
 * 値を Option に持ち上げる
 */
export const pureOption = <A>(a: A): Option<A> => {
  // TODO: 実装
  throw new Error('Not implemented')
}

/**
 * ap (Option)
 *
 * Option<A → B> と Option<A> から Option<B> を作る
 */
export const apOption =
  <A, B>(ff: Option<(a: A) => B>) =>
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
 * ap (Array)
 *
 * 関数の配列と値の配列から、すべての組み合わせを適用した結果の配列を作る
 */
export const apArray =
  <A, B>(ff: ((a: A) => B)[]) =>
  (fa: A[]): B[] => {
    // TODO: 実装
    throw new Error('Not implemented')
  }

// ============================================
// テストパート
// ============================================

const double = (x: number) => x * 2
const increment = (x: number) => x + 1
const id = <A>(x: A): A => x

// Option のテスト
// ============================================

test('pureOption', () => {
  assert.deepStrictEqual(pureOption(42), some(42))
})

test('apOption - Some', () => {
  const result = apOption(some(double))(some(3))
  assert.deepStrictEqual(result, some(6))
})

test('apOption - None function', () => {
  const result = apOption(none<(x: number) => number>())(some(3))
  assert.deepStrictEqual(result, none())
})

test('apOption - None value', () => {
  const result = apOption(some(double))(none<number>())
  assert.deepStrictEqual(result, none())
})

test('apOption - 恒等律', () => {
  const opt = some(42)
  assert.deepStrictEqual(apOption(pureOption(id))(opt), opt)
})

test('apOption - 準同型', () => {
  const x = 3
  const left = apOption(pureOption(double))(pureOption(x))
  const right = pureOption(double(x))
  assert.deepStrictEqual(left, right)
})

// Array のテスト
// ============================================

test('pureArray', () => {
  assert.deepStrictEqual(pureArray(42), [42])
})

test('apArray - basic', () => {
  const result = apArray([double, increment])([1, 2])
  // [double(1), double(2), increment(1), increment(2)]
  assert.deepStrictEqual(result, [2, 4, 2, 3])
})

test('apArray - empty functions', () => {
  const result = apArray<number, number>([])([1, 2])
  assert.deepStrictEqual(result, [])
})

test('apArray - empty values', () => {
  const result = apArray([double, increment])([])
  assert.deepStrictEqual(result, [])
})

test('apArray - 恒等律', () => {
  const arr = [1, 2, 3]
  assert.deepStrictEqual(apArray([id])(arr), arr)
})

test('apArray - 準同型', () => {
  const x = 3
  const left = apArray(pureArray(double))(pureArray(x))
  const right = pureArray(double(x))
  assert.deepStrictEqual(left, right)
})
