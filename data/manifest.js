/**
 * The NHSH Times｜週次清單設定檔（data/manifest.js）
 *
 * 【每週新增週報 2 步驟】
 * 1. 將新的一週資料檔放進 data/ 資料夾（例如：data/w01.js）
 * 2. 在下方 NHSH_ISSUE_FILES 陣列「最前面」加一行 'data/w01.js', 即可自動置頂！
 *    （注意：每行路徑結尾都要有半形逗號，只有最後一行可省略）
 *
 * 【若曾修改已發佈的舊週次文字，想讓讀者立刻看到更新】
 * 只需把下方 NHSH_DATA_VERSION 的文字改掉（例如 '2026-02-16-v2'）即可清除瀏覽器快取。
 */

window.NHSH_DATA_VERSION = '2026-01-26-v1';

window.NHSH_ISSUE_FILES = [
  // 未來新增第一週（2/16）時，直接把 'data/w01.js', 貼在這一行上方：
  'data/w00.js' // 測試版（Issue #1 範例：AI Agents Wedding & AI Music Ethics）
];
