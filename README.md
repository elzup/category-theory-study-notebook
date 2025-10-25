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
│   ├── week1_category.ipynb        # TypeScript 実装・実行例
│   ├── week2_functor.ipynb
│   └── ...
├── haskell/
│   ├── Category.hs                 # 完成版実装
│   ├── week1_category_challenge.hs # バグ修正チャレンジ（理論説明付き）
│   ├── Functor.hs
│   └── ...
├── typescript/
│   ├── category.ts
│   ├── functor.ts
│   └── ...
├── tests/
│   ├── category_test.hs            # QuickCheck による法則テスト
│   ├── category_test.ts            # Deno による法則テスト
│   └── ...
└── README.md
```

---

## 🎓 学習の進め方

### 1️⃣ TypeScript で動かす（Notebook）

各週の Notebook（`notebooks/weekN_*.ipynb`）で TypeScript コードを実行しながら理解を深める。

- 実装例を実行する
- 図式（Mermaid）で可視化する
- 法則を確認する

### 2️⃣ Haskell でバグ修正チャレンジ

`haskell/weekN_*_challenge.hs` には意図的にバグが含まれている。

**手順：**

1. ファイルを読む（理論説明とヒントが書いてある）
2. バグを見つける
3. 修正する
4. コンパイルして確認する

```bash
# コンパイル
ghc haskell/week1_category_challenge.hs

# 実行
./haskell/week1_category_challenge
```

### 3️⃣ 法則テストを実行

実装が圏論の法則を満たしているか確認する。

**TypeScript (Deno):**

```bash
deno test tests/category_test.ts
```

**Haskell (QuickCheck):**

```bash
# QuickCheck をインストール（初回のみ）
cabal install --lib QuickCheck

# テスト実行
runhaskell tests/category_test.hs
```

---

## 🧪 テスト実行コマンドまとめ

| 言語       | コマンド                                  | 目的                           |
| ---------- | ----------------------------------------- | ------------------------------ |
| TypeScript | `deno test tests/category_test.ts`        | 法則の property-based テスト   |
| Haskell    | `runhaskell tests/category_test.hs`       | QuickCheck による法則検証      |
| Haskell    | `ghc haskell/week1_category_challenge.hs` | バグ修正チャレンジのコンパイル |

---

## 📖 Agentへの引き継ぎ情報

* **Notebook 中心の進行**：

  * 各コマごとに Jupyter Notebook で TypeScript の演習コードを実行。
  * 検証・可視化（Mermaid 等）も含む。

* **Haskell はバグ修正チャレンジ形式**：

  * `haskell/weekN_*_challenge.hs` に理論説明とバグ入りコードを配置。
  * 学習者がバグを見つけて修正する形式。

* **最終成果物**：

  * `.hs` と `.ts` ファイルにそれぞれ完成コードをまとめる（`haskell/*.hs`, `typescript/*.ts`）。
  * 法則テストで正しさを検証（`tests/*_test.{hs,ts}`）。

* **Agent タスク**：

  * 各週終了時に notebook 内容をレビュー。
  * `.hs` と `.ts` の差分同期を支援。
  * 関手・モナド構造の一貫性をチェック。

---


