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
