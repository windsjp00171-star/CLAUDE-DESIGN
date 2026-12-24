/* 自動產生，請不要手改：scripts/update_live.py 每小時由 GitHub Actions 更新。
   沒有這個檔、或內容是 null 時，網頁照樣顯示 data/projects.js 的內容。 */
window.PORTFOLIO_LIVE = {
 "generatedAt": "2026-12-24T22:50Z",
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
   "commits": 149,
   "notes": [
    "新頁面「你是資料的門神",
    "半日資安課「常見的搭配」與頁尾、首頁頁尾加上入口；sitemap、llms.txt 補上；後台聯絡留言認得這一頁",
    "清掉「單元開放」留下的程式"
   ],
   "notesDate": "2026-12-22",
   "public": true,
   "updated": "2026-12-22"
  },
  "data-hub": {
   "commits": 47,
   "public": false,
   "updated": "2026-12-04"
  },
  "event-portal": {
   "commits": 710,
   "public": false,
   "updated": "2026-12-24"
  },
  "finance": {
   "commits": 288,
   "public": false,
   "updated": "2026-12-24"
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
   "commits": 35,
   "notes": [
    "文件與測試資料拿掉跟特定使用情境（教會系統）有關的字樣，改成通用說法",
    "使用者體驗走查後的修正",
    "報告頁「一次複製全部修復指令」"
   ],
   "notesDate": "2026-12-24",
   "public": true,
   "updated": "2026-12-24"
  },
  "secretary": {
   "commits": 366,
   "notes": [
    "放寬到 300 秒後讀表仍然超時。讀表模型改用較少思考（low），150 秒沒回來就改用較快的模型再讀一次，兩次都不行…",
    "後台服事表原本一次最多只讀 1000 筆（從最舊的開始），再多一兩季，最新的服事就會看不到，看起來像沒匯入。現在會分頁…",
    "傳服事表 PDF 後只回「解析中…」就沒下文、資料沒寫入"
   ],
   "notesDate": "2026-12-23",
   "public": true,
   "updated": "2026-12-23"
  },
  "tianfu-diary": {
   "commits": 224,
   "public": false,
   "updated": "2026-12-24"
  },
  "zone-games": {
   "commits": 76,
   "public": true,
   "updated": "2026-11-27"
  }
 },
 "totals": {
  "commits": 3833,
  "repos": 30
 }
};
