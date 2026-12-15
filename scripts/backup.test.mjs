// バックアップ（JSON）の書き出しのテスト。
// 統合アプリ「活動ログ」が取り込む形式なので、項目名を変えると引き継げなくなる。
import assert from "node:assert/strict";
import { backupFileName, buildPostingBackup } from "../js/backup.js";

const container = {
  version: 2,
  activeAccountId: "a1",
  accounts: [{ id: "a1", name: "候補者A" }, { id: "a2", name: "候補者B" }],
  accountStates: {
    a1: { activities: [{ id: "x1", date: "2026-12-01", memo: "改行\nと\"引用符\"" }] },
    a2: { activities: [] }
  }
};
const now = new Date(2026, 11, 5, 8, 30);

const backup = buildPostingBackup(container, now);
assert.equal(backup.format, "poskatsu-backup");
assert.equal(backup.version, 1);
assert.equal(backup.exportedAt, now.toISOString());
assert.deepEqual(backup.container, container, "すべての活動アカウントが入る");
assert.deepEqual(JSON.parse(JSON.stringify(backup)), backup, "ファイルに書いて読み戻しても変わらない");

backup.container.accounts[0].name = "書き換え";
assert.equal(container.accounts[0].name, "候補者A", "控えを変えても元のデータは変わらない");

assert.throws(() => buildPostingBackup(undefined, now), /書き出せるデータがありません/);
assert.throws(() => buildPostingBackup({ accounts: [] }, now), /書き出せるデータがありません/);

assert.equal(backupFileName(now), "poskatsu-backup-2026-12-05.json", "日付は端末の現地時刻で付ける");

console.log("backup tests: format, all accounts, isolation, invalid data, and file name passed");
