{-# LANGUAGE ScopedTypeVariables #-}

module CategoryTest where

import Category
import Test.QuickCheck

-- | 恒等律のテスト: f ∘ id = f = id ∘ f
prop_identity_left :: Fun Int Int -> Int -> Bool
prop_identity_left (Fun _ f) x =
  (f .: identity) x == f x

prop_identity_right :: Fun Int Int -> Int -> Bool
prop_identity_right (Fun _ f) x =
  (identity .: f) x == f x

-- | 結合律のテスト: h ∘ (g ∘ f) = (h ∘ g) ∘ f
prop_associativity :: Fun Int Int -> Fun Int Int -> Fun Int Int -> Int -> Bool
prop_associativity (Fun _ f) (Fun _ g) (Fun _ h) x =
  ((h .: g) .: f) x == (h .: (g .: f)) x

-- | 恒等射が実際に恒等射であることのテスト
prop_identity_is_identity :: Int -> Bool
prop_identity_is_identity x = identity x == x

-- | すべてのテストを実行
runTests :: IO ()
runTests = do
  putStrLn "=== Category Laws: QuickCheck Tests ==="
  putStrLn ""

  putStrLn "Testing identity (left): f ∘ id = f"
  quickCheck (prop_identity_left :: Fun Int Int -> Int -> Bool)

  putStrLn "\nTesting identity (right): id ∘ f = f"
  quickCheck (prop_identity_right :: Fun Int Int -> Int -> Bool)

  putStrLn "\nTesting associativity: (h ∘ g) ∘ f = h ∘ (g ∘ f)"
  quickCheck (prop_associativity :: Fun Int Int -> Fun Int Int -> Fun Int Int -> Int -> Bool)

  putStrLn "\nTesting identity morphism: id x = x"
  quickCheck (prop_identity_is_identity :: Int -> Bool)

  putStrLn "\n=== All tests completed ==="

main :: IO ()
main = runTests
