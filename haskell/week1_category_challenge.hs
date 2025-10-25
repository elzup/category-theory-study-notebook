{-
Week 1: 圏の基本 (Category Basics) - Haskell バグ修正チャレンジ

## 🎯 学習目標

圏論における基本概念を理解し、以下を実装する：

1. **対象 (Object)** と **射 (Morphism)** の概念
2. **合成 (Composition)**: f: A → B と g: B → C に対して g ∘ f: A → C
3. **恒等射 (Identity)**: 各対象 A に対して id_A: A → A

## 📐 圏 (Category) とは

圏 C は以下で構成される：

- **対象 (Objects)** の集まり: A, B, C, ...
- **射 (Morphisms/Arrows)** の集まり: f: A → B
- **合成 (Composition)**: f: A → B と g: B → C に対して g ∘ f: A → C
- **恒等射 (Identity)**: 各対象 A に対して id_A: A → A

### 圏の法則

1. **結合律 (Associativity)**: h ∘ (g ∘ f) = (h ∘ g) ∘ f
2. **左単位律**: id_B ∘ f = f (for f: A → B)
3. **右単位律**: f ∘ id_A = f (for f: A → B)

## 🐛 バグ修正チャレンジ

このファイルには意図的に **6つのバグ** が含まれています。
以下の手順で修正してください：

1. ファイルをコンパイルする: `ghc haskell/week1_category_challenge.hs`
2. エラーメッセージを読む
3. バグを見つけて修正する
4. テストを実行する: `runhaskell tests/category_test.hs`

### ヒント

- [ ] Bug 1: `myIdentity` の型シグネチャが多相的でない
- [ ] Bug 2: `myCompose` の実装で引数の順序が逆
- [ ] Bug 3: `doubleThenIncrement` の合成順序が間違っている
- [ ] Bug 4: `associativityLeft` の実装が間違っている
- [ ] Bug 5: `identityRight` で使う関数の型が合わない
- [ ] Bug 6: `applyTwice` の型シグネチャに型穴がある

-}

{-# LANGUAGE Rank2Types #-}

module CategoryChallenge where

-- | 恒等射 (Identity morphism)
-- 🐛 Bug 1: 型シグネチャが狭すぎます（Int に限定されている）
myIdentity :: Int -> Int
myIdentity x = x

-- | 射の合成 (Composition of morphisms)
-- 🐛 Bug 2: 実装で f と g の順序が逆です
myCompose :: (b -> c) -> (a -> b) -> (a -> c)
myCompose g f = \x -> f (g x)  -- ← 修正してください

-- | 中置演算子としての合成 (右から左へ)
( .: ) :: (b -> c) -> (a -> b) -> (a -> c)
( .: ) = myCompose
infixr 9 .:

-- 実装例: 具体的な射

double :: Int -> Int
double x = x * 2

increment :: Int -> Int
increment x = x + 1

triple :: Int -> Int
triple x = x * 3

-- | 🐛 Bug 3: 合成の順序が "double then increment" と逆です
doubleThenIncrement :: Int -> Int
doubleThenIncrement = double .: increment  -- ← 修正してください

-- | 圏の法則を確認するための関数

-- 🐛 Bug 4: 結合律の左辺が間違っています
-- 左辺: h ∘ (g ∘ f)
-- 右辺: (h ∘ g) ∘ f
associativityLeft :: Int -> Int
associativityLeft = triple .: (double .: increment)  -- ← 修正してください

associativityRight :: Int -> Int
associativityRight = (triple .: increment) .: double

-- | 単位律の確認
-- f ∘ id = f = id ∘ f

identityLeft :: Int -> Int
identityLeft = double .: id  -- Prelude の id を使用（これは正しい）

-- 🐛 Bug 5: myIdentity の型が直っていないとこれはコンパイルエラーになります
identityRight :: Int -> Int
identityRight = myIdentity .: double  -- ← myIdentity の型を直してください

-- | 🐛 Bug 6: 型穴（_）を埋めてください
applyTwice :: (a -> _) -> a -> _
applyTwice f x = f (f x)

-- | メイン関数 (テスト実行用)
main :: IO ()
main = do
  putStrLn "=== Category Theory: Basic Category (Bugfix Challenge) ==="
  putStrLn ""
  putStrLn "🐛 このコードには6つのバグがあります。修正してください！"
  putStrLn ""

  putStrLn "1. Identity morphism:"
  print $ myIdentity 42  -- 期待値: 42
  putStrLn ""

  putStrLn "2. Composition (double then increment):"
  print $ doubleThenIncrement 3  -- 期待値: (3 * 2) + 1 = 7
  putStrLn ""

  putStrLn "3. Associativity law (should be equal):"
  print $ associativityLeft 2   -- 期待値: 15
  print $ associativityRight 2  -- 期待値: 15
  putStrLn ""

  putStrLn "4. Identity law (all should be equal):"
  print $ double 5         -- 期待値: 10
  print $ identityLeft 5   -- 期待値: 10
  print $ identityRight 5  -- 期待値: 10
  putStrLn ""

  putStrLn "5. Apply twice:"
  print $ applyTwice double 3    -- 期待値: 12 (3 * 2 * 2)
  print $ applyTwice increment 5 -- 期待値: 7 (5 + 1 + 1)
  putStrLn ""

  putStrLn "✅ すべてのテストがパスすれば修正完了です！"

{-
## 解答例（スクロールして確認）




























## 🔓 解答

### Bug 1: myIdentity の型シグネチャ

誤:
```haskell
myIdentity :: Int -> Int
```

正:
```haskell
myIdentity :: a -> a
```

**理由**: 恒等射はすべての型に対して機能する必要があるため、多相型にする必要があります。
Int に限定すると、他の型（String, Bool など）に使えません。

---

### Bug 2: myCompose の実装

誤:
```haskell
myCompose g f = \x -> f (g x)
```

正:
```haskell
myCompose g f = \x -> g (f x)
```

**理由**: 合成 `g ∘ f` は「まず f を適用し、その結果に g を適用する」という意味です。
数学的には (g ∘ f)(x) = g(f(x)) と定義されます。

---

### Bug 3: doubleThenIncrement の合成順序

誤:
```haskell
doubleThenIncrement = double .: increment
```

正:
```haskell
doubleThenIncrement = increment .: double
```

**理由**: "double then increment" は「まず double、次に increment」を意味します。
合成は右から左に読むので、`increment .: double` が正しいです。
- `(increment .: double) x = increment (double x) = (x * 2) + 1`

---

### Bug 4: associativityLeft の実装

誤:
```haskell
associativityLeft = triple .: (double .: increment)
```

正:
```haskell
associativityLeft = triple .: (increment .: double)
```

**理由**: 結合律は `h ∘ (g ∘ f) = (h ∘ g) ∘ f` です。
- `associativityLeft` は `triple .: (increment .: double)` であるべき
- `associativityRight` は `(triple .: increment) .: double`

両者が同じ結果になることを確認します。

---

### Bug 5: identityRight での myIdentity の使用

これは Bug 1 の副作用です。myIdentity の型を `a -> a` に修正すれば、
`identityRight = myIdentity .: double` もコンパイルできるようになります。

---

### Bug 6: applyTwice の型穴

誤:
```haskell
applyTwice :: (a -> _) -> a -> _
```

正:
```haskell
applyTwice :: (a -> a) -> a -> a
```

**理由**: `applyTwice` は関数を2回適用します。
- 1回目: `f :: a -> a` を適用して `a` を得る
- 2回目: 同じ `f` を適用するため、入力と出力の型は同じでなければならない

したがって、型は `(a -> a) -> a -> a` になります。

---

## 📚 理論的背景

### 多相型と圏論

Haskell の多相型は、圏論の「すべての対象に対して」という概念に対応します。
`id :: a -> a` は、すべての型 `a` に対する恒等射を一つの関数で表現しています。

### 合成の方向

数学的記法 `g ∘ f` は右から左に読みます：
```
(g ∘ f)(x) = g(f(x))
```

Haskell の `(.)` 演算子もこの順序に従います：
```haskell
(g . f) x = g (f x)
```

### 結合律の重要性

結合律 `h ∘ (g ∘ f) = (h ∘ g) ∘ f` により、合成の計算順序を自由に選べます。
これは、関数のパイプライン処理を最適化する際に重要な性質です。

-}
