# Wiki-modoki

Zensical で構築した日本語の Wiki です。記事は `docs/`、サイト設定は `zensical.toml` にあります。

## ローカルで確認する

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
zensical serve
```

http://localhost:8000/ で表示を確認できます。`zensical build --clean` で静的サイトを `site/` に生成します。

## Cloudflare Workers に公開する

公開先は https://wiki-modoki.n7s.workers.dev/ です。上記の仮想環境を有効にし、Node.js の LTS 版と npm を用意します。

```sh
npm ci
npx cf auth login  # 初回のみ
npm run deploy
```

`npm run deploy` は Zensical で再ビルドし、`site/` の内容だけを Workers Static Assets に公開します。公開せずに確認するには `npm run build && npx cf deploy ./site --dry-run` を実行します。
