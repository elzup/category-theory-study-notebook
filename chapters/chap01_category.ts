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

// ============================================
// 実装パート
// ============================================

/**
 * 恒等射 (Identity)
 *
 * すべての型 A に対して、入力をそのまま返す関数。
 *
 * 🐛 TODO: 実装を完成させてください
 */
export const id = <A>(x: A): A => {
  return x // ← ここを実装
}

// --- テスト ---
console.log('=== id のテスト ===')
console.log(id(42)) // 期待値: 42
console.log(id('hello')) // 期待値: "hello"
console.log(id(true)) // 期待値: true

// ============================================

/**
 * 合成 (Composition)
 *
 * 2つの関数 f: A → B と g: B → C を合成して、
 * 新しい関数 g ∘ f: A → C を作る。
 *
 * 🐛 TODO: 型パラメータと実装を完成させてください
 */
export const compose =
  <A, B, C>( // ← 型パラメータ C を追加してください
    g: (b: B) => C, // ← 戻り値の型を修正してください
    f: (a: A) => B
  ) =>
  (a: A): C => {
    // ← 戻り値の型を修正してください
    return g(f(a)) // ← 実装を完成させてください
  }

// --- テスト ---
console.log('\n=== compose のテスト ===')

const double = (x: number): number => x * 2
const increment = (x: number): number => x + 1
const triple = (x: number): number => x * 3

// double then increment: (3 * 2) + 1 = 7
console.log(compose(increment, double)(3)) // 期待値: 7

// increment then double: (3 + 1) * 2 = 8
console.log(compose(double, increment)(3)) // 期待値: 8

// ============================================

/**
 * パイプ (Pipe)
 *
 * compose の逆順版。左から右に関数を適用する。
 * pipe(f, g)(x) = g(f(x))
 *
 * 🐛 TODO: 実装を完成させてください
 */
export const pipe =
  <A, B, C>(f: (a: A) => B, g: (b: B) => C) =>
  (a: A): C => {
    return g(f(a)) // ← 実装を完成させてください
  }

// --- テスト ---
console.log('\n=== pipe のテスト ===')

// pipe は左から右に読める
console.log(pipe(double, increment)(3)) // (3 * 2) + 1 = 7
console.log(pipe(increment, double)(3)) // (3 + 1) * 2 = 8

// ============================================
// 法則の検証
// ============================================

console.log('\n=== 単位律の検証 ===')
// f ∘ id = f = id ∘ f

const result1 = double(5) // 10
const result2 = compose(double, id)(5) // id ∘ double
const result3 = compose(id, double)(5) // double ∘ id

console.log(`double(5)              = ${result1}`) // 10
console.log(`compose(double, id)(5) = ${result2}`) // 10
console.log(`compose(id, double)(5) = ${result3}`) // 10
console.log(
  `単位律: ${result1 === result2 && result2 === result3 ? '✅ OK' : '❌ NG'}`
)

// ============================================

console.log('\n=== 結合律の検証 ===')
// h ∘ (g ∘ f) = (h ∘ g) ∘ f

const left = compose(compose(triple, increment), double)(2)
const right = compose(triple, compose(increment, double))(2)

console.log(`(h ∘ g) ∘ f = ${left}`) // ((2 * 2) + 1) * 3 = 15
console.log(`h ∘ (g ∘ f) = ${right}`) // ((2 * 2) + 1) * 3 = 15
console.log(`結合律: ${left === right ? '✅ OK' : '❌ NG'}`)

// ============================================
// まとめ
// ============================================

console.log('\n=== まとめ ===')
console.log('✅ id (恒等射) を実装しました')
console.log('✅ compose (合成) を実装しました')
console.log('✅ pipe (パイプライン) を実装しました')
console.log('✅ 単位律を検証しました')
console.log('✅ 結合律を検証しました')
console.log('\n次のチャプター: chap02_functor.ts')
