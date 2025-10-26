# 圏論を TypeScript で学ぶノート

## 📊 概要

**TypeScript** でコーディングしながら **圏論 (Category Theory)** を学習する。
各チャプターは1ファイル完結で、関数を実装しながら理論を体験する。

---

## 🎯 学習方針

- **1チャプター = 1ファイル**: `chapters/chapNN_*.ts` に全て集約
- **虫食い形式**: `___` の部分を埋めながら実装を完成させる
- **即座に検証**: 実装のすぐ下にテストコードがあり、実行して確認できる
- **関数の積み重ね**: 各チャプターで実装した関数を使って次のチャプターへ進む

---

## 📁 ディレクトリ構成

```
category-theory-study-notebook/
├── chapters/
│   ├── chap01_category.ts       # 圏の基本
│   ├── chap02_functor.ts        # 関手
│   ├── chap03_monad.ts          # モナド
│   └── ...
├── package.json
├── tsconfig.json
├── .envrc                       # CHAPTER=chap01_category
├── test-ts.sh                   # テスト実行スクリプト
└── README.md
```

---

## 🚀 セットアップ

```bash
# 依存関係をインストール
npm install

# TypeScript をインストール（グローバルまたはローカル）
npm install -g tsx

# または
npm install --save-dev tsx
```

---

## 📖 学習の進め方

### 1. チャプターファイルを開く

```bash
code chapters/chap01_category.ts
```

### 2. 虫食い (`___`) を埋める

ファイル内の `___` の部分を実装していく。
各関数には理論説明とヒントが書いてある。

### 3. 実行して確認

```bash
# 直接実行
npx tsx chapters/chap01_category.ts

# または .envrc を使う
export CHAPTER=chap01_category
./test-ts.sh
```

### 4. コンソール出力を確認

```
=== id のテスト ===
42
"hello"
true

=== compose のテスト ===
7
8

=== 単位律の検証 ===
...
```

---

## 📝 チャプターファイルのテンプレート

各チャプターは以下の構造に統一されています：

\`\`\`typescript
/**
 * Chapter N: {テーマ}
 *
 * ## 🎯 学習目標
 * - ...
 *
 * ## 📐 理論
 * - ...
 */

// ============================================
// 実装パート
// ============================================

/**
 * 関数名
 *
 * 説明
 *
 * 🐛 TODO: 実装を完成させてください
 */
export const functionName = <A>(x: A): A => {
  return ___; // ← ここを埋める
};

// --- テスト ---
console.log("=== functionName のテスト ===");
console.log(functionName(42));  // 期待値: ...

// ============================================
// 法則の検証
// ============================================

console.log("\\n=== 法則の検証 ===");
// 法則が成り立つか確認

// ============================================
// まとめ
// ============================================

console.log("\\n=== まとめ ===");
console.log("✅ 実装した関数");
console.log("✅ 検証した法則");
console.log("\\n次のチャプター: chapNN_*.ts");
\`\`\`

---

## 🕰 学習スケジュール (1コマ=1時間, 全24コマ)

| コマ   | ファイル名              | テーマ                 | 実装する主な関数                           |
| ------ | ----------------------- | ---------------------- | ------------------------------------------ |
| **1**  | chap01_category.ts      | 圏の基本               | `id`, `compose`, `pipe`                    |
| **2**  | chap02_set.ts           | 関数圏 Set             | 型定義と基本関数                           |
| **3**  | chap03_functor.ts       | 関手 (Functor)         | `map`, `fmap`                              |
| **4**  | chap04_functor_laws.ts  | 関手則                 | 関手則の検証                               |
| **5**  | chap05_applicative.ts   | 適用関手               | `pure`, `ap`, `liftA2`                     |
| **6**  | chap06_monad.ts         | モナド入門             | `flatMap`, `bind`, `chain`                 |
| **7**  | chap07_monad_laws.ts    | モナド則               | モナド則の検証                             |
| **8**  | chap08_io.ts            | IO モナド              | `IO` 型定義                                |
| **9**  | chap09_natural.ts       | 自然変換               | `optionToArray`, `arrayToOption`           |
| **10** | chap10_compose.ts       | 関手合成               | `Compose` 実装                             |
| **11** | chap11_product.ts       | 積と余積               | `Tuple`, `Either`                          |
| **12** | chap12_dual.ts          | 双対性                 | `Dual`, `reverse`                          |
| **13** | chap13_adjunction.ts    | アジュンクション       | `Hom` 型構造                               |
| **14** | chap14_reader.ts        | Reader モナド          | `Reader`, `ask`, `local`                   |
| **15** | chap15_writer.ts        | Writer モナド          | `Writer`, `tell`, `listen`                 |
| **16** | chap16_state.ts         | State モナド           | `State`, `get`, `put`, `modify`            |
| **17** | chap17_free.ts          | Free モナド            | `Free`, `liftF`                            |
| **18** | chap18_kleisli.ts       | Kleisli 圏             | `Kleisli` 構造                             |
| **19** | chap19_category_ops.ts  | 圏の積・余積           | `ProductCategory`, `CoproductCategory`     |
| **20** | chap20_end.ts           | End・Coend             | `End`, `Coend` の例                        |
| **21** | chap21_transformer.ts   | モナド変換子           | `MaybeT`, `StateT`                         |
| **22** | chap22_design.ts        | 圏論的設計             | 実アプリケーション例                       |
| **23** | chap23_review.ts        | モナド則整理           | すべてのモナドの法則検証                   |
| **24** | chap24_summary.ts       | 総復習・拡張           | 自作構造の実装                             |

---

## 🧪 テスト実行

```bash
# 特定のチャプターを実行
npx tsx chapters/chap01_category.ts

# .envrc を使う場合
export CHAPTER=chap01_category
./test-ts.sh

# または direnv
direnv allow
./test-ts.sh
```

---

## 📚 実装する関数一覧

この講義全体で実装する関数の一覧です。各チャプターで段階的に実装していきます。

### 🔹 Chapter 1: 圏の基本
- `id` - 恒等射
- `compose` - 関数合成（右から左）
- `pipe` - パイプライン（左から右）

### 🔹 Chapter 2: 関数圏 Set
- 基本的な型定義と関数

### 🔹 Chapter 3: 関手 (Functor)
- `map` - 配列の map
- `fmap` - 汎用的な Functor の map
- `Functor` 型クラス

### 🔹 Chapter 4: 関手則
- 関手則の検証関数

### 🔹 Chapter 5: 適用関手 (Applicative)
- `pure` - 値を文脈に持ち上げる
- `ap` - 関数適用
- `liftA2` - 2引数関数の持ち上げ

### 🔹 Chapter 6: モナド
- `flatMap` / `bind` / `chain` - モナディック結合
- `of` / `return` - 値をモナドに持ち上げる
- `Monad` 型クラス

### 🔹 Chapter 7: モナド則
- 左単位律、右単位律、結合律の検証

### 🔹 Chapter 8: IO モナド
- `IO` - 副作用を表す型
- `unsafePerformIO` - IO を実行

### 🔹 Chapter 9: 自然変換
- `optionToArray` - Option から Array への変換
- `arrayToOption` - Array から Option への変換
- 他の自然変換の例

### 🔹 Chapter 10: 関手合成
- `Compose` - 関手の合成

### 🔹 Chapter 11: 積と余積
- `Tuple` - 直積
- `Either` - 余積（直和）
- `first`, `second` - 射影
- `left`, `right` - 注入

### 🔹 Chapter 12: 双対性
- `Dual` - 双対圏
- `reverse` - 射の反転

### 🔹 Chapter 13: アジュンクション
- `Hom` - Hom 集合
- 随伴関手の例

### 🔹 Chapter 14: Reader モナド
- `Reader` - Reader モナド型
- `ask` - 環境を読む
- `local` - 環境を変更
- `runReader` - Reader を実行

### 🔹 Chapter 15: Writer モナド
- `Writer` - Writer モナド型
- `tell` - ログを書く
- `listen` - ログを聞く
- `runWriter` - Writer を実行

### 🔹 Chapter 16: State モナド
- `State` - State モナド型
- `get` - 状態を取得
- `put` - 状態を設定
- `modify` - 状態を変更
- `runState` - State を実行

### 🔹 Chapter 17: Free モナド
- `Free` - Free モナド型
- `liftF` - Functor を Free に持ち上げる
- `foldFree` - Free を解釈

### 🔹 Chapter 18: Kleisli 圏
- `Kleisli` - Kleisli 射
- `composeK` - Kleisli 合成

### 🔹 Chapter 19: 圏の積・余積
- `ProductCategory` - 圏の積
- `CoproductCategory` - 圏の余積

### 🔹 Chapter 20: End・Coend
- `End` - End の例
- `Coend` - Coend の例

### 🔹 Chapter 21: モナド変換子
- `MaybeT` - Maybe モナド変換子
- `StateT` - State モナド変換子
- `lift` - モナドを持ち上げる

### 🔹 Chapter 22-24: 応用・総復習
- 実アプリケーション例
- 全法則の検証
- 自作構造の実装

---

## 📖 参考資料

- [Category Theory for Programmers](https://bartoszmilewski.com/2014/10/28/category-theory-for-programmers-the-preface/)
- [Learn You a Haskell for Great Good!](http://learnyouahaskell.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)

---

## 📝 Haskell について

元々このプロジェクトは TypeScript と Haskell の両方で進める予定でしたが、
学習効率を優先して **TypeScript のみ** に変更しました。

Haskell での圏論学習に興味がある場合は、以下のリソースをご参照ください：
- [Haskell Wiki - Category Theory](https://wiki.haskell.org/Category_theory)
- [Typeclassopedia](https://wiki.haskell.org/Typeclassopedia)

---

## ✅ 完了したチャプター

- [ ] Chapter 1: 圏の基本
- [ ] Chapter 2: 関数圏 Set
- [ ] Chapter 3: 関手
- [ ] ...

---

Happy Learning! 🎓
