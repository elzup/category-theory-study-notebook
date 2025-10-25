# 微分的に進める在家型「売れる種の地域」開発計画

## 📊 概要

**TypeScript** と **Haskell** を両方使いながら、コーディングを通じて **圏論 (Category Theory)** を学習する。
すべての課題は Jupyter Notebook で実験しながら進め、最終的に `.hs` と `.ts` ファイルにまとめる。

---

# 🕰 学習スケジュール (1コマ=1時間, 全24コマ)

| コマ   | テーマ                 | 圏論の焦点             | 実装（Haskell / TypeScript 共通） | Notebook アウトプット    |
| ------ | ---------------------- | ---------------------- | --------------------------------- | ------------------------ |
| **1**  | 圏の基本               | 対象・射・合成・恒等射 | `id`, `compose`                   | 図式と関数合成の例       |
| **2**  | 関数圏 `Set`           | 型と関数の圏           | 型定義＋単純関数                  | 型と射の対応図           |
| **3**  | 関手 (Functor)         | 構造を保つ写像         | `map` / `fmap`                    | Functor動作デモ          |
| **4**  | 関手則                 | 恒等・合成保持         | 関手則の検証テスト                | Functor法則ノート        |
| **5**  | 適用関手 (Applicative) | 関手上の関数適用       | `pure`, `ap`, `liftA2`            | 演算の流れ可視化         |
| **6**  | モナド入門             | 計算の文脈             | `flatMap` / `>>=`                 | 逐次計算の可視化         |
| **7**  | モナド則               | 単位律・結合律         | QuickCheck / Jest で検証          | 法則確認ノート           |
| **8**  | IOモナド               | 副作用の抽象化         | `IO`型定義                        | 時間軸のシミュレーション |
| **9**  | 自然変換               | 関手間の構造保存       | `Option → Array` など             | 構造変換の可視化         |
| **10** | 関手合成               | Functor ∘ Functor      | `Compose` 実装                    | 合成構造のデモ           |
| **11** | 積と余積               | Product / Coproduct    | `Tuple`, `Either`                 | 二項構造の図解           |
| **12** | 双対性                 | 逆向きの圏             | `Dual` / `reverse`                | 矢印反転の図式           |
| **13** | アジュンクション入門   | 左右随伴の直感         | `Hom`型構造, `Reader` 関手        | Adjoint 図式             |
| **14** | Readerモナド           | 関数依存性             | `Reader r a = r -> a`             | Reader依存関係可視化     |
| **15** | Writerモナド           | ログ付き計算           | `(a, w)` / `Writer`               | 出力履歴の追跡           |
| **16** | Stateモナド            | 状態付き計算           | `State s a = s -> (a,s)`          | 状態遷移の可視化         |
| **17** | Freeモナド             | 抽象構文木             | `Free` 実装                       | ASTと遅延評価図          |
| **18** | Kleisli圏              | モナド射の圏           | `Kleisli` 構造                    | 関数連鎖の流れ図         |
| **19** | 圏の積・余積再訪       | 圏の組み合わせ         | `(C×D)` 定義                      | 複合圏の図式             |
| **20** | End・Coend             | 関手の極限             | `End`, `Coend`例                  | 高階関手ノート           |
| **21** | モナド変換子           | `MaybeT`, `StateT`     | モナド入れ子構造                  | Transformer階層図        |
| **22** | 圏論的設計             | 実アプリへの応用       | Reader+State 構成                 | 圏論設計パターン図       |
| **23** | モナド則整理           | 恒等・結合律まとめ     | すべてのモナドを横断検証          | 総合法則ノート           |
| **24** | 総復習・拡張           | 双対・随伴まとめ       | 小演習 & 自作構造                 | 全体まとめと展望         |



---

## 📓 Notebook / コード構成

```
category-theory-study-notebook/
├── notebooks/
│   ├── chap1_category_typescript.ipynb  # TypeScript バグ修正チャレンジ
│   ├── chap1_category_haskell.ipynb     # Haskell バグ修正チャレンジ
│   ├── chap2_functor_typescript.ipynb
│   ├── chap2_functor_haskell.ipynb
│   └── ...
├── haskell/
│   ├── Category.hs                      # 完成版実装
│   ├── chap1_category_challenge.hs      # バグ修正チャレンジ（理論説明付き）
│   ├── Functor.hs
│   └── ...
├── typescript/
│   ├── category.ts                      # 完成版実装
│   ├── category_challenge.ts            # バグ修正チャレンジ
│   ├── functor.ts
│   └── ...
├── tests/
│   ├── chap1_category_test.hs           # QuickCheck による法則テスト
│   ├── chap1_category_test.ts           # Deno による法則テスト
│   └── ...
├── .envrc                               # 環境変数（CHAPTER_ID）
├── test-ts.sh                           # TypeScript テストスクリプト
├── test-hs.sh                           # Haskell テストスクリプト
├── test-all.sh                          # 全テストスクリプト
└── README.md
```

---

## 🎓 学習の進め方

### 0️⃣ 環境設定

`.envrc` で現在学習中のチャプターを設定：

```bash
# .envrc を編集
export CHAPTER_ID="chap1_category"

# 環境変数を読み込む
source .envrc

# または direnv を使う場合
direnv allow
```

### 1️⃣ バグ修正チャレンジ（Notebook）

各チャプターの Notebook で TypeScript/Haskell のバグを修正：

- `notebooks/chap1_category_typescript.ipynb` - TypeScript（5つのバグ）
- `notebooks/chap1_category_haskell.ipynb` - Haskell（6つのバグ）

**特徴：**
- 虫食い問題（型穴 `_` を埋める）
- 理論説明とヒント付き
- 図式（Mermaid）で可視化

### 2️⃣ チャレンジコードを修正

バグ入りコードファイルを直接修正：

```bash
# TypeScript
code typescript/category_challenge.ts

# Haskell
code haskell/chap1_category_challenge.hs
ghc haskell/chap1_category_challenge.hs  # コンパイルで確認
./haskell/chap1_category_challenge       # 実行
```

### 3️⃣ テストを実行

**簡単な方法（テストスクリプトを使用）：**

```bash
# TypeScript テスト
./test-ts.sh

# Haskell テスト
./test-hs.sh

# 両方実行
./test-all.sh
```

**直接実行する場合：**

```bash
# TypeScript
deno test tests/${CHAPTER_ID}_test.ts

# Haskell
runhaskell tests/${CHAPTER_ID}_test.hs
```

---

## 🧪 テスト実行コマンドまとめ

| 方法                  | コマンド                                | 説明                                          |
| --------------------- | --------------------------------------- | --------------------------------------------- |
| **推奨**              | `./test-all.sh`                         | TypeScript + Haskell を両方実行               |
| TypeScript スクリプト | `./test-ts.sh`                          | `.envrc` の `CHAPTER_ID` を使用               |
| Haskell スクリプト    | `./test-hs.sh`                          | `.envrc` の `CHAPTER_ID` を使用               |
| TypeScript 直接       | `deno test tests/chap1_category_test.ts` | 直接ファイルを指定                            |
| Haskell 直接          | `runhaskell tests/chap1_category_test.hs` | 直接ファイルを指定                            |
| Haskell コンパイル    | `ghc haskell/chap1_category_challenge.hs` | チャレンジコードのコンパイル確認              |

### 初回セットアップ

```bash
# QuickCheck をインストール（Haskell テスト用、初回のみ）
cabal install --lib QuickCheck

# テストスクリプトに実行権限を付与（初回のみ）
chmod +x test-ts.sh test-hs.sh test-all.sh
```

---

## 📖 Agentへの引き継ぎ情報

### ファイル命名規則

- **Notebook**: `notebooks/chapN_{topic}_{typescript|haskell}.ipynb`
- **チャレンジコード**: `{typescript|haskell}/chapN_{topic}_challenge.{ts|hs}`
- **完成版コード**: `{typescript|haskell}/{Topic}.{ts|hs}`
- **テスト**: `tests/chapN_{topic}_test.{ts|hs}`

### バグ修正チャレンジ形式

* **TypeScript と Haskell の両方がバグ修正チャレンジ**：
  * `typescript/chapN_{topic}_challenge.ts` - 5つ程度のバグ
  * `haskell/chapN_{topic}_challenge.hs` - 6つ程度のバグ
  * 虫食い問題（型穴 `_`）を含む
  * ファイル内に理論説明・ヒント・解答例を記載

* **Notebook はチャレンジのガイド**：
  * TypeScript 用と Haskell 用で2つ作成
  * バグの説明とヒントを段階的に提示
  * 図式（Mermaid）で可視化

* **完成版コードは別ファイル**：
  * `haskell/{Topic}.hs` - 正しい実装
  * `typescript/{topic}.ts` - 正しい実装

### テスト環境

* **`.envrc` で CHAPTER_ID を管理**：
  * 現在学習中のチャプターを `CHAPTER_ID` に設定
  * テストスクリプトが自動的に該当するテストを実行

* **テストスクリプト**：
  * `test-ts.sh` - TypeScript テスト実行
  * `test-hs.sh` - Haskell テスト実行
  * `test-all.sh` - 両方実行

### Agent タスク

  * 各チャプター終了時に notebook 内容をレビュー。
  * チャレンジコードのバグが適切な難易度かチェック。
  * 完成版コードと法則テストの一貫性を確認。

---


