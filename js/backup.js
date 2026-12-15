// 全データのバックアップ（JSON）を作る。
// 統合アプリ「活動ログ」が読み込む形式なので、項目名は変えないこと。

const BACKUP_FORMAT = "poskatsu-backup";

/**
 * 全活動アカウントの内容を1つの控えにまとめる。
 * @param {Record<string, any>} container store.export() の戻り値
 * @param {Date} [now]
 * @returns {{format: string, version: number, exportedAt: string, container: Record<string, any>}}
 * @throws {Error} 活動アカウントの情報が読み取れないとき
 */
export function buildPostingBackup(container, now = new Date()) {
  if (!Array.isArray(container?.accounts) || !container.accountStates) throw new Error("書き出せるデータがありません。");
  return { format: BACKUP_FORMAT, version: 1, exportedAt: now.toISOString(), container: structuredClone(container) };
}

/**
 * 保存するファイルの名前。日付は端末の現地時刻で付ける。
 * @param {Date} [now]
 * @returns {string}
 */
export function backupFileName(now = new Date()) {
  const pad = (/** @type {number} */ value) => String(value).padStart(2, "0");
  return `${BACKUP_FORMAT}-${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}.json`;
}
