/**
 * Week 1: 圏の基本 (Category Basics) - TypeScript バグ修正チャレンジ
 *
 * ## 🎯 学習目標
 *
 * 圏論における基本概念を理解し、以下を実装する：
 *
 * 1. **対象 (Object)** と **射 (Morphism)** の概念
 * 2. **合成 (Composition)**: f: A → B と g: B → C に対して g ∘ f: A → C
 * 3. **恒等射 (Identity)**: 各対象 A に対して id_A: A → A
 *
 * ## 📐 圏 (Category) とは
 *
 * 圏 C は以下で構成される：
 *
 * - **対象 (Objects)** の集まり: A, B, C, ...
 * - **射 (Morphisms/Arrows)** の集まり: f: A → B
 * - **合成 (Composition)**: f: A → B と g: B → C に対して g ∘ f: A → C
 * - **恒等射 (Identity)**: 各対象 A に対して id_A: A → A
 *
 * ### 圏の法則
 *
 * 1. **結合律 (Associativity)**: h ∘ (g ∘ f) = (h ∘ g) ∘ f
 * 2. **単位律 (Identity)**: f ∘ id_A = f = id_B ∘ f (for f: A → B)
 *
 * ## 🐛 バグ修正チャレンジ
 *
 * このファイルには意図的に **5つのバグ** が含まれています。
 * 以下の手順で修正してください：
 *
 * 1. コードを読む
 * 2. バグを見つける（型エラー、実装ミス、法則違反）
 * 3. 修正する
 * 4. テストを実行する: `deno test tests/category_test.ts`
 *
 * ### ヒント
 *
 * - [ ] Bug 1: 恒等射の実装が間違っている
 * - [ ] Bug 2: 合成の型定義が不完全
 * - [ ] Bug 3: 合成の実装で引数の順序が逆
 * - [ ] Bug 4: pipe の実装が compose と同じになっている
 * - [ ] Bug 5: doubleThenIncrement の合成順序が間違っている
 */

/**
 * 恒等射 (Identity morphism)
 * すべての対象 A に対して id_A :: A -> A が存在する
 *
 * 🐛 Bug 1: この実装は恒等射ではありません
 */
export const id = <A>(x: A): A => {
  return x + 1; // ← これを修正してください
};

/**
 * 射の合成 (Composition of morphisms)
 * f :: A -> B と g :: B -> C に対して、g ∘ f :: A -> C
 *
 * 🐛 Bug 2: 型定義が不完全です（型パラメータが足りない）
 * 🐛 Bug 3: 実装で f と g の順序が逆です
 */
export const compose = <A, B>(
  // ← 型パラメータを追加してください
  g: (b: B) => _______, // ← ここを埋めてください
  f: (a: A) => B
) => {
  return (a: A): _______ => f(g(a)); // ← 戻り値の型と実装を修正してください
};

/**
 * パイプライン演算子 (左から右へ)
 * f >> g は g(f(x)) と同じ
 *
 * 🐛 Bug 4: この実装は compose と同じですが、pipe は逆順であるべきです
 */
export const pipe = <A, B, C>(f: (a: A) => B, g: (b: B) => C) => {
  return (a: A): C => g(f(a)); // ← 本当にこれで正しい？
};

// 実装例: 具体的な射

export const double = (x: number): number => x * 2;

export const increment = (x: number): number => x + 1;

export const triple = (x: number): number => x * 3;

/**
 * 合成の例
 *
 * 🐛 Bug 5: "double then increment" なのに順序が逆です
 */
export const doubleThenIncrement = compose(double, increment); // ← これを修正してください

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
  console.log("=== Category Theory: Basic Category (Bugfix Challenge) ===\n");

  console.log("🐛 このコードには5つのバグがあります。修正してください！\n");

  console.log("1. Identity morphism:");
  console.log(id(42)); // 期待値: 42
  console.log();

  console.log("2. Composition (double then increment):");
  console.log(doubleThenIncrement(3)); // 期待値: (3 * 2) + 1 = 7
  console.log();

  console.log("3. Associativity law (should be equal):");
  console.log(associativityDemo(2)); // 期待値: [15, 15]
  console.log();

  console.log("4. Identity law (all should be equal):");
  console.log(identityDemo(5)); // 期待値: [10, 10, 10]
  console.log();

  console.log("✅ すべてのテストがパスすれば修正完了です！");
}

/*
## 解答例（スクロールして確認）


























## 🔓 解答

### Bug 1: id の実装
```typescript
// 誤: return x + 1;
// 正: return x;
export const id = <A>(x: A): A => x;
```

恒等射は入力をそのまま返す必要があります。

### Bug 2 & 3: compose の型と実装
```typescript
// 誤: <A, B>
// 正: <A, B, C>
export const compose = <A, B, C>(
  g: (b: B) => C,  // ← C を追加
  f: (a: A) => B
) => {
  return (a: A): C => g(f(a));  // ← C を追加、f(g(a)) を g(f(a)) に修正
};
```

### Bug 4: pipe の実装
```typescript
// 実は Bug 4 はトリックです！
// pipe の実装は正しいです。compose と同じ結果になりますが、
// 引数の順序が逆なので使い方が異なります：
// - compose(g, f)(x) = g(f(x))  // 右から左
// - pipe(f, g)(x) = g(f(x))     // 左から右

// つまり Bug 4 は「バグがない」というのが答えです。
```

### Bug 5: doubleThenIncrement
```typescript
// 誤: compose(double, increment)
// 正: compose(increment, double)
export const doubleThenIncrement = compose(increment, double);
```

"double then increment" は「まず double、次に increment」なので、
compose(increment, double) が正しいです。compose は右から左に読みます。

## 📚 理論的背景

### 合成の方向について

数学的記法 `g ∘ f` は「まず f を適用し、次に g を適用する」を意味します：

```
(g ∘ f)(x) = g(f(x))
```

TypeScript では：

```typescript
compose(g, f)(x) = g(f(x))  // 右から左に読む
pipe(f, g)(x) = g(f(x))     // 左から右に読む
```

どちらも結果は同じですが、可読性が異なります。

### なぜ compose は右から左なのか？

数学的な慣習に従っているためです。関数合成 `g ∘ f` は右側の関数から先に適用します。
一方、pipe は直感的な「データの流れ」を表現するため、左から右に読めるようになっています。

*/
