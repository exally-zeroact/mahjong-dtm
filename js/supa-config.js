/* supa-config.js — ★本番DB★ (mahjong-dtm)
 * ============================================================================
 * ★このrepoで 倉庫の向き先（URL・鍵・ref）を持ってよいのは このファイルだけ★
 *   他のどのファイルにも書かない。tests/no-hardcoded-supa.test.mjs が破りを赤にする。
 * ★repo名を環境の証拠にするな★＝判断は remote と この env でする。
 * ★このファイルは本番だけの作り（運ぶ道具 scripts/hakobu.mjs の PROD_ONLY）＝テスト線から運ばない・消さない★
 * env = この配信がどの環境か（'test' | 'prod'）＝js/env-badge.js の帯はこれ1つで決まる。'prod'＝帯は出ない。
 * 倉庫: 本番（全アプリ共有の本番倉庫）。部屋(schema): mahjong。
 *   url と publishable(公開鍵)は 画面に 埋めてよい物＝持ち主以外は RLS が 止める。
 */
window.SUPA = {
  url: 'https://tnfwipbgfgjaymlszeid.supabase.co',
  key: 'sb_publishable_UHPc5Vh6jMsMA-EXmITHig_KvZC0sQe',
  env: 'prod'
};
