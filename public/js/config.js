/**
 * クイズシステム全体設定
 */
const CONFIG = {
  // Google Apps Script (GAS) をデプロイしたら、そのウェブアプリURLをここに貼り付けてください
  // 空文字 ("") の場合は、自動的にブラウザローカル同期モード（タブ間リアルタイム連携）で動作します。
  GAS_API_URL: "https://script.google.com/macros/s/AKfycbys_YEmtBesagY8DkuC-f-jvseW49v3Nz4C8-CGb5VLHA9zsSJqfUonghV1bD_r7EdwOQ/exec",

  // GAS接続時のポーリング間隔 (ミリ秒) - 高速レスポンス化により1.8秒に短縮
  POLL_INTERVAL_MS: 1800,

  // 最大想定参加人数
  MAX_PARTICIPANTS: 45,

  // アプリタイトル
  APP_TITLE: "天浜線 文化財めぐり号 クイズ",

  // 管理者画面の簡易パスコードロック（好きな英数字に変更可能。空文字 "" にするとロック無効）
  ADMIN_PIN: "htmt1940",

  // 管理者画面のテスト用ダミー回答ツール表示（本番は false 推奨。URL末尾に ?dev=1 を付けると一時表示可能）
  SHOW_DEV_TOOLS: false,

  // デバッグログ出力（本番は false 推奨）
  DEBUG: false
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = CONFIG;
}
