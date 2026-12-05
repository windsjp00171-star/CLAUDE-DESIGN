/* 自動產生，請不要手改：scripts/update_live.py 每小時由 GitHub Actions 更新。
   沒有這個檔、或內容是 null 時，網頁照樣顯示 data/projects.js 的內容。 */
window.PORTFOLIO_LIVE = {
 "generatedAt": "2026-12-05T01:47Z",
 "projects": {
  "acts-survivors": {
   "commits": 204,
   "notes": [
    "會合合擊（分頭行動）",
    "搭檔合擊（同行合擊）要兩人在 90 以內才發動（bond_rules.near），分頭行動時不會隔空合擊",
    "敵人被驅散時的消散效果畫成整張走路圖（四個方向、每格都畫），畫面上冒出一整片半透明的蝙蝠、蜘蛛殘影，也拖慢畫面；改成只…"
   ],
   "notesDate": "2026-11-27",
   "public": true,
   "updated": "2026-11-27"
  },
  "bible-book": {
   "commits": 257,
   "notes": [
    "詞條庫新增約 900 個詞條，涵蓋創世記到啟示錄",
    "tools/sparks_diff.py",
    "單字詞「艾」可標（全經搜尋確認用法唯一）"
   ],
   "notesDate": "2026-10-31",
   "public": true,
   "updated": "2026-11-27"
  },
  "cell-reporter": {
   "commits": 155,
   "public": false,
   "updated": "2026-11-29"
  },
  "church-ms": {
   "commits": 324,
   "notes": [
    "行事曆的行程標題、說明可以夾帶惡意腳本（XSS）",
    "牧者、小組長用 LINE 登入後不能查閱日記",
    "查閱日記頁的成員頭像太大、排成一直排"
   ],
   "notesDate": "2026-11-28",
   "public": true,
   "updated": "2026-11-28"
  },
  "course": {
   "commits": 143,
   "notes": [
    "加上 MIT 授權（LICENSE），README 補「授權」段落",
    "RepoDoctor 的公開入口",
    ".repodoctorignore"
   ],
   "notesDate": "2026-12-04",
   "public": true,
   "updated": "2026-12-04"
  },
  "data-hub": {
   "commits": 47,
   "public": false,
   "updated": "2026-12-04"
  },
  "event-portal": {
   "commits": 700,
   "public": false,
   "updated": "2026-12-04"
  },
  "finance": {
   "commits": 230,
   "public": false,
   "updated": "2026-12-04"
  },
  "fooding-hunter": {
   "commits": 49,
   "public": true,
   "updated": "2026-11-27"
  },
  "group": {
   "commits": 66,
   "notes": [
    "自動化測試套件（pytest，tests/）",
    "關鍵設計：tests/conftest.py 在 import app 之前清空 SUPABASE_URL，強制整套跑在",
    "GitHub Actions（.github/workflows/tests.yml）"
   ],
   "notesDate": "2026-07-19",
   "public": true,
   "updated": "2026-11-27"
  },
  "pitchpal": {
   "commits": 65,
   "notes": [
    "BPM 加入敬拜歌的「慢拍先驗」",
    "代價：在電子舞曲（本來就 110 以上）上嚴格命中從 85.5% 降到約 20%；真實是快歌的敬拜歌（約 110–14…",
    "新增「速度 ÷2」「速度 ×2」按鈕"
   ],
   "notesDate": "2026-10-31",
   "public": true,
   "updated": "2026-11-27"
  },
  "repodoctor": {
   "commits": 33,
   "notes": [
    "報告頁「一次複製全部修復指令」",
    "資料表上鎖（RLS）的判定分成兩種（使用者回報",
    "範例報告跟著更新，總分改成照公式算出來的 59"
   ],
   "notesDate": "2026-12-04",
   "public": true,
   "updated": "2026-12-04"
  },
  "secretary": {
   "commits": 32,
   "notes": [
    "Dashboard 與服事表全面改版為「LINE 對話原生」風格",
    "Dashboard 新增改成底部的聊天式輸入列，可直接打字送出；時間與專案可以展開填寫",
    "編輯改成底部滑出面板，刪除移到面板內；可按 Esc 或點背景關閉"
   ],
   "notesDate": "2026-10-01",
   "public": true,
   "updated": "2026-11-27"
  },
  "tianfu-diary": {
   "commits": 219,
   "public": false,
   "updated": "2026-12-04"
  },
  "zone-games": {
   "commits": 76,
   "public": true,
   "updated": "2026-11-27"
  }
 },
 "totals": {
  "commits": 3267,
  "repos": 27
 }
};
