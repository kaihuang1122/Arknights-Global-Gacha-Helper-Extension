# Arknights Global Gacha Helper Extension / 明日方舟國際服尋訪紀錄截取擴充功能

A Chromium extension to assist in extracting authentication cookies (`ak-user-global`) from the official Arknights website (Hypergryph/Gryphline) and safely sending them to the [Arknights Global Gacha Analyze](https://github.com/kaihuang1122/Arknights-Global-Gacha-Analyze) web application for generating statistical dashboards.

明日方舟國際服的登入輔助擴充功能，能夠協助您「一鍵」安全地由官方網站擷取登入憑證，並傳送至您的統計分析服務器。

## Get it on Chrome Web Store / 從擴充功能商店安裝

<!-- This extension has been published and is available for install from the Chrome Web Store.
您可以直接於 Chrome 線上應用程式商店安裝目前的最新正式版：

🔗 [Arknights Global Gacha Helper (Chrome Web Store)]() -->

## Building / 如何安裝開發版

If you wish to load the unpacked extension manually:
如果您想自行匯入未打包的開發版本：

1. Download or clone this repository.
2. Open Chrome and go to `chrome://extensions/`.
3. Enable "Developer mode" (開啟「開發人員模式」，位於右上角).
4. Click "Load unpacked" (點擊「載入未封裝項目」), and select the `extension/` directory.

## Privacy & Data Collection / 隱私權規範

The extension requires specific permissions to fetch your authentication status on the official domain. We DO NOT persistently store your tokens on any third-party databases, and we DO NOT share your data with advertisers. For details, please review our full Privacy Policy at the related web repository.
本擴充功能需要讀取您於官方網域下的驗證狀態（Cookie / Role-Token）。我們絕不會將您的 Token 明文儲存於任何資料庫，亦不作其他無關用途或販售給第三方。詳細規範請參考主專案綁定的隱私權政策。

---

## Disclaimer & Copyright / 免責與版權聲明

1. This extension and its author are not affiliated with, endorsed by, or authorized by the game's developers or publishers (including Hypergryph, Longcheng, Ariel, Yostar, or Studio Montagne).
1. 本擴充功能與遊戲開發商或發行商（如鷹角網路、龍成網路、艾瑞爾網路、悠星網路或蒙塔山工作室）無任何關聯，也未經其授權。

2. The original source code of this extension is licensed under the MIT License. However, all in-game assets, concepts, and intellectual properties associated with "Arknights" are strictly for personal and academic research. Any commercial use or resale utilizing the "Arknights" IP is strictly prohibited. Users engaging in such infringing behavior will bear full legal responsibility.
2. 本擴充功能的原創底層程式碼採 MIT 授權開源。但任何與「明日方舟」相關的介面設計與美術素材，僅供學術與個人研究，**嚴禁將本開發套件基於明日方舟的型態進行任何商業用途或轉售**。任何侵犯版權的商業行為須由使用者自行負擔完全之法律責任。
