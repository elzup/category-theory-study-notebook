/**
 * Category Theory: Basic Category
 * 圏の基本 - 対象・射・合成・恒等射
 */

/**
 * 恒等射 (Identity morphism)
 * すべての対象 A に対して id_A :: A -> A が存在する
 */
export const id = <A>(x: A): A => x;

/**
 * 射の合成 (Composition of morphisms)
 * f :: A -> B と g :: B -> C に対して、g ∘ f :: A -> C
 */
export const compose =
  <A, B, C>(g: (b: B) => C, f: (a: A) => B) =>
  (a: A): C =>
    g(f(a));

/**
 * 合成演算子 (パイプライン風)
 * f >> g は g(f(x)) と同じ (左から右へ)
 */
export const pipe =
  <A, B, C>(f: (a: A) => B, g: (b: B) => C) =>
  (a: A): C =>
    g(f(a));

// 実装例: 具体的な射

export const double = (x: number): number => x * 2;

export const increment = (x: number): number => x + 1;

export const triple = (x: number): number => x * 3;

/**
 * 合成の例
 */
export const doubleThenIncrement = compose(increment, double);

/**
 * 圏の法則を確認するための関数
 */

/**
 * 結合律: h ∘ (g ∘ f) = (h ∘ g) ∘ f
 */
export const associativityDemo = (x: number): [number, number] => {
  const left = compose(compose(triple, increment), double);
  const right = compose(triple, compose(increment, double));
  return [left(x), right(x)];
};

/**
 * 単位律: f ∘ id = f = id ∘ f
 */
export const identityDemo = (x: number): [number, number, number] => {
  const original = double(x);
  const leftId = compose(double, id)(x);
  const rightId = compose(id, double)(x);
  return [original, leftId, rightId];
};

/**
 * メイン関数 (テスト実行用)
 */
if (import.meta.main) {
  console.log("=== Category Theory: Basic Category ===\n");

  console.log("1. Identity morphism:");
  console.log(id(42)); // 42
  console.log();

  console.log("2. Composition (double then increment):");
  console.log(doubleThenIncrement(3)); // (3 * 2) + 1 = 7
  console.log();

  console.log("3. Associativity law:");
  console.log(associativityDemo(2)); // [15, 15]
  console.log();

  console.log("4. Identity law:");
  console.log(identityDemo(5)); // [10, 10, 10]
}
