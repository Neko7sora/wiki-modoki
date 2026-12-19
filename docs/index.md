---
title: ホーム
hide:
  - navigation
  - toc
  - edit
---

<div class="hero" markdown>
# Wiki-modoki

GitHub を活用した Wiki 構築ガイド
</div>

## ガイド

<div class="guides" markdown>
[:material-book-open-variant-outline: Wiki-modoki について :material-arrow-right:](about.md)
[:material-code-tags: 記法サンプル :material-arrow-right:](admonitions.md)
[:material-eye-off-outline: ナビゲーションの非表示 :material-arrow-right:](hide.md)
</div>

## 記事を追加する

1. `docs/guide.md` を作り、先頭に `# はじめての記事` と書きます。本文には[記法サンプル](admonitions.md)の例を使えます。
2. `zensical.toml` の `nav` 配列に次の行を追加します。

    ```toml
    { "はじめての記事" = "guide.md" },
    ```

3. プロジェクトのルートで `zensical serve` を実行し、ブラウザで `http://localhost:8000/guide/` を開きます。

初回は [README の手順](https://github.com/Neko7sora/wiki-modoki#ローカルで確認する)で Zensical をインストールしてください。

## Zensical コマンド

| コマンド | 説明 |
| --- | --- |
| `zensical new [directory]` | 新しい Zensical プロジェクトを作成します。 |
| `zensical serve` | ローカルでプレビューし、変更を自動で反映します。 |
| `zensical build` | 静的サイトを生成します。 |
| `zensical --help` | ヘルプを表示します。 |

## プロジェクト構成

    zensical.toml    # サイトの設定
    docs/
        index.md  # トップページ
        ...       # その他の記事や画像
