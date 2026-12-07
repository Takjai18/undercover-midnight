# 🕵️ 誰是卧底・殺人版 (Undercover Midnight)

> ⚠️ **PRODUCTION DEPLOYMENT WARNING (Grok Build 必讀)**：
> 在 push 到 `main` 分支前，**必須**確認 `public/index.html` 內的 `id="dev-download-bundle-btn"` 及整段 `<!-- DEV-ONLY START --> ... <!-- DEV-ONLY END -->` 已被徹底移除（若經由網頁內的 `📦 下載部署包` 按鈕匯出，系統已自動清除該段代碼）。

專為教會團契破冰設計的多裝置同步陣營推理網頁遊戲（Mode C 架構・午夜推理館 `noir-mystery` 主題），支援 **有主持人模式**（夜晚閉眼指人、主持手機記錄）及 **無主持人全手機模式**（房主一同遊玩、全員手機秘密行動與投票）。

---

## 📁 專案結構

```text
undercover-midnight/
├── public/
│   └── index.html       # 前端主頁（午夜推理館 UI、Tarot 翻牌查詞、QR Code、題庫管理、主持後台）
├── worker.js            # Cloudflare Worker + Durable Object (UndercoverRoom) WebSocket 伺服器
├── wrangler.toml        # 單一 Worker + Static Assets + SQLite Durable Object 設定
└── README.md            # 本部署指南
```

---

## 🚀 Phase 1：建立獨立 GitHub Repository

1. 於 GitHub 建立新 Repository：`Takjai18/undercover-midnight`（Public 或 Private 皆可）。
2. 將本專案所有檔案推送至 `main` 分支：
   ```bash
   git init
   git add .
   git commit -m "feat: initial release of undercover-midnight (Mode C)"
   git branch -M main
   git remote add origin https://github.com/Takjai18/undercover-midnight.git
   git push -u origin main
   ```

---

## ☁️ Phase 2：部署至 Cloudflare Workers（Mode C 單一 Worker 標準）

> **重要架構原則**：Mode C 多人連線遊戲**切勿**另外建立 Cloudflare Pages 網站，必須以**單一 Cloudflare Worker（內含 `[assets]` 靜態資源 + SQLite Durable Objects）**同源部署於 `https://undercover-midnight.ymtwill.workers.dev/`。

1. 確認已登入 Wrangler CLI：
   ```bash
   npx wrangler login
   ```
2. 直接於專案根目錄執行部署（首次部署會自動套用 `v1` SQLite Durable Object migration）：
   ```bash
   npx wrangler deploy
   ```
3. 部署完成後，正式網址為：
   **`https://undercover-midnight.ymtwill.workers.dev/`**

---

## 🔗 Phase 3：同時連結至 KYC Joshua 及 KYC Daniel 破冰遊戲專區

請將以下遊戲卡片（分類標籤：`陣營推理`／`多人連線`，主按鈕色：`#E63E7A` `開遊戲`）**同時**加入以下兩個網站的 `#icebreaking` 專區：

1. **`Takjai18/kyc-joshua`** → `https://kyc-joshua.pages.dev/#icebreaking`
2. **`Takjai18/kyc-daniel`** → `https://kyc-daniel.pages.dev/#icebreaking`

範例卡片資料（按主站現有格式微調）：
- **遊戲名稱**：`🕵️ 誰是卧底・殺人版`
- **分類標籤**：`陣營推理` / `手機連線`
- **簡介**：`平民與卧底各持相近詞語，發言後入夜——覺得自己係卧底即可出手殺人，誤判即自爆！支援主持人與無主持人全手機模式。`
- **連結網址**：`https://undercover-midnight.ymtwill.workers.dev/`
- **CTA 按鈕**：`開遊戲`（背景 `#E63E7A`、白字）

---

## ✅ Phase 4：上線驗收清單 (Live Verification Checklist)

- [ ] 開啟 `https://undercover-midnight.ymtwill.workers.dev/`，確認頂部導覽列**沒有** `📦 下載部署包` 按鈕，且原始碼不含 `DEV-ONLY`。
- [ ] **有主持人模式測試**：主持開房 → 顯示 4 位數 PIN 及 QR Code → 至少 3 部手機掃碼入房 → 開局後每部手機按住 Tarot 卡查詞（主持可切換劇透開關）→ 入夜後主持於手機標記 1 名卧底殺人及 1 名平民誤殺 → 天光結算確認「卧底目標陣亡、誤殺平民自爆、全場不公佈死者身份」→ 投票及終局揭曉正常。
- [ ] **無主持人模式測試**：玩家開房成為房主並同樣獲派詞語 → 全員手機發言、秘密夜間選擇（沉默／殺人）、秘密投票 → 斷線重整後能自動重連原座位。
- [ ] **跨團契通用檢查**：介面完全不含特定團契名稱。
- [ ] **雙主站入口檢查**：`kyc-joshua.pages.dev/#icebreaking` 與 `kyc-daniel.pages.dev/#icebreaking` 均已顯示卡片並能正常跳轉。
