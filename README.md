# Café こもれび（架空のカフェのホームページ）

**架空の店舗のサンプルです。** 実在のお店ではなく、住所・電話番号・お知らせもすべて架空のものです。
ホームページ制作の作品例として、1ページ完結のカフェ紹介サイトを作りました。

公開URL: https://tomoki-tsubokawa.github.io/cafe-komorebi/

| パソコン（幅1280px） | スマホ（幅375px） |
|---|---|
| ![パソコン表示](docs/screenshot-pc.png) | ![スマホ表示](docs/screenshot-sp.png) |

## 見どころ

- **スマホ対応**: 幅768px未満ではメニュー（≡ボタン）に切り替わり、写真や文字の並びも1列に整えます。幅320pxの小さな画面でも横にはみ出しません。
- **メニューのタブ切り替え**: ドリンク／フード／スイーツをタブで切り替え。マウスだけでなく、キーボード（矢印キー）でも操作できます。
- **JavaScriptが使えなくても読める**: JavaScriptが動かない環境では、すべてのメニューとナビのリンクがそのまま表示されます。
- **外部への通信ゼロ**: Webフォント・CDN・地図の埋め込み・アクセス解析を使っていません。地図は実在の場所ではなく、SVGで描いた地図風の図です。
- **画像が読み込めなくても崩れない**: すべての画像に代替テキスト（alt）と縦横サイズを指定しています。

## 使った技術

- HTML / CSS / JavaScript（フレームワークなし。JavaScriptは2つの小さな関数のみ）
- テスト: [Playwright](https://playwright.dev/)（Chromium）
- 制作: AI（Claude Code）の支援を受けて作成しました。

## ローカルでの見方

```
python -m http.server 8000
```

起動後、ブラウザで http://localhost:8000 を開いてください。

## テスト

```
npm install
npx playwright install chromium
npm test
```

すでにインストール済みのChromiumを使いたい場合は、環境変数 `PW_CHROMIUM_PATH` にその実行ファイルのパスを指定すると、そちらが使われます。

## 写真の出典

写真はすべてUnsplashの無料素材です。撮影者と元ページは [CREDITS.md](CREDITS.md) にまとめています。
