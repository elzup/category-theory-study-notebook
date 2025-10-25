{-# LANGUAGE Rank2Types #-}

module Category where

-- | 恒等射 (Identity morphism)
-- すべての対象 A に対して id_A :: A -> A が存在する
identity :: a -> a
identity x = x

-- | 射の合成 (Composition of morphisms)
-- f :: A -> B と g :: B -> C に対して、g ∘ f :: A -> C
compose :: (b -> c) -> (a -> b) -> (a -> c)
compose g f = \x -> g (f x)

-- | 中置演算子としての合成 (右から左へ)
(.:) :: (b -> c) -> (a -> b) -> (a -> c)
(.:) = compose
infixr 9 .:

-- 実装例: 具体的な射

double :: Int -> Int
double x = x * 2

increment :: Int -> Int
increment x = x + 1

triple :: Int -> Int
triple x = x * 3

-- | 合成の例
doubleThenIncrement :: Int -> Int
doubleThenIncrement = increment .: double

-- | 圏の法則を確認するための関数

-- 結合律: h ∘ (g ∘ f) = (h ∘ g) ∘ f
associativityDemo :: Int -> (Int, Int)
associativityDemo x =
  let left  = (triple .: increment) .: double
      right = triple .: (increment .: double)
  in (left x, right x)

-- 単位律: f ∘ id = f = id ∘ f
identityDemo :: Int -> (Int, Int, Int)
identityDemo x =
  let original = double x
      leftId   = (double .: identity) x
      rightId  = (identity .: double) x
  in (original, leftId, rightId)

-- | メイン関数 (テスト実行用)
main :: IO ()
main = do
  putStrLn "=== Category Theory: Basic Category ==="
  putStrLn ""

  putStrLn "1. Identity morphism:"
  print $ identity 42  -- 42
  putStrLn ""

  putStrLn "2. Composition (double then increment):"
  print $ doubleThenIncrement 3  -- (3 * 2) + 1 = 7
  putStrLn ""

  putStrLn "3. Associativity law:"
  print $ associativityDemo 2  -- (15, 15)
  putStrLn ""

  putStrLn "4. Identity law:"
  print $ identityDemo 5  -- (10, 10, 10)
