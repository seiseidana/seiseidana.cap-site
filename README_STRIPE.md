# CAPS by Taketo – Stripe 決済対応（Vercel向け）

このフォルダは **Vercel** にそのままデプロイできます。静的サイト + サーバーレス関数で **Stripe Checkout** を使った先払いに対応しています。

## セットアップ手順

1) リポジトリ作成 & 環境変数
- GitHub にこのフォルダをアップロード
- Vercel で新規プロジェクトを作成し、以下を **Environment Variables** に設定  
  - `STRIPE_SECRET_KEY` : Stripe の Secret key（例：`sk_live_...` またはテスト `sk_test_...`）
  - （任意）`STRIPE_WEBHOOK_SECRET` : Webhook を使う場合に設定

2) Stripe のダッシュボード設定（テストから）
- 開発用としてテストキーで動作確認 → 問題なければライブキーへ切替
- **Webhook（任意）** を使う場合は、Vercelにデプロイ後に `https://<your-domain>/api/webhook` をエンドポイントに設定し、`checkout.session.completed` を有効化

3) 価格・税・配送
- 価格は **¥24,200** で固定（`api/create-checkout-session.js` の `unit_amount`）
- 送料は **着払い** のため、決済には含めていません
- `shipping_address_collection` により、Stripe Checkout でも住所が収集されます
- さらにフォームで受け取った詳細は **metadata** としてセッションに保存されます

4) カスタマイズ
- 作品画像の差し替え：`images/`
- テキスト調整：`index.html`
- メール通知やスプレッドシート連携は `api/webhook.js` に追記してください（SendGridやGmail API等）

## ローカル開発（任意）
```
npm i
vercel dev
```
- Stripe のテストキーを `.env` に入れておくと便利です（`.env.example` 参照）
- Webhook を試す場合は `stripe listen --forward-to localhost:3000/api/webhook`

## 注意
- フォームの「画像ファイル」そのものは送信しません。**URL共有**を推奨し、決済後の自動返信（または手動メール）に画像を添付してもらう運用を想定しています。

---

© CAPS by Taketo
