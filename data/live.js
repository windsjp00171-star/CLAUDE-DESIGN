/* 自動產生，請不要手改：scripts/update_live.py 每小時由 GitHub Actions 更新。
   沒有這個檔、或內容是 null 時，網頁照樣顯示 data/projects.js 的內容。 */
window.PORTFOLIO_LIVE = {
 "generatedAt": "2026-12-28T17:44Z",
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
   "commits": 258,
   "notes": [
    "詞條庫新增約 900 個詞條，涵蓋創世記到啟示錄",
    "tools/sparks_diff.py",
    "單字詞「艾」可標（全經搜尋確認用法唯一）"
   ],
   "notesDate": "2026-12-18",
   "public": true,
   "updated": "2026-12-18"
  },
  "cell-reporter": {
   "commits": 159,
   "public": false,
   "updated": "2026-12-24"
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
   "commits": 159,
   "notes": [
    "紙本講義重新排版，跟上「先做再說」的課程。每單元分三部分，各從新的一頁開始",
    "第一頁的 QR code 直接帶到網頁上要複製的那段話，不用照著紙打字",
    "名詞最多印 6 個；「點卡片看」「拉拉看」這種紙上做不到的句子不再印出來"
   ],
   "notesDate": "2026-12-28",
   "public": true,
   "updated": "2026-12-28"
  },
  "data-hub": {
   "commits": 47,
   "public": false,
   "updated": "2026-12-04"
  },
  "event-portal": {
   "commits": 713,
   "public": false,
   "updated": "2026-12-26"
  },
  "finance": {
   "commits": 294,
   "public": false,
   "updated": "2026-12-26"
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
   "commits": 41,
   "notes": [
    "健檢途中任何沒接住的錯誤（例如資料庫欄位還沒加），現在都會把那次健檢標成失敗並請使用者重新健檢；原本會永遠卡在「掃描中」",
    "「我的專案」的查詢失敗時（例如自動健檢的欄位還沒生效），原本會顯示「還沒有可以健檢的 repo」而專案明明在；現在退回…",
    "自動健檢：在「我的專案」勾選後，worker 每次執行（約每 3 小時）會檢查主分支有沒有新的 commit，有的話自…"
   ],
   "notesDate": "2026-12-25",
   "public": true,
   "updated": "2026-12-25"
  },
  "secretary": {
   "commits": 367,
   "notes": [
    "交給 Claude",
    "提醒到點的卡片、存檔的卡片多一顆「🤖 交給 Claude」",
    "「交給 Claude 內容」直接放進佇列，「佇列」看還有哪些沒做"
   ],
   "notesDate": "2026-12-28",
   "public": true,
   "updated": "2026-12-28"
  },
  "tianfu-diary": {
   "commits": 227,
   "public": false,
   "updated": "2026-12-25"
  },
  "zone-games": {
   "commits": 76,
   "public": true,
   "updated": "2026-11-27"
  }
 },
 "totals": {
  "commits": 3884,
  "repos": 30
 }
};
