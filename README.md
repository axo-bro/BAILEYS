🚀 AXO BAILEYS

<p align="center">
  <b>Advanced WhatsApp Web API Library</b><br>
  Modified Baileys by Axo Developer
</p>

---

📖 Introduction

AXO BAILEYS is a modified WhatsApp Web API library based on WhiskeySockets Baileys, developed by Axo Developer.

Designed for WhatsApp bot developers with enhanced messaging capabilities, Rich Messages, authentication support, and additional WhatsApp features.

---

📦 Installation

Install langsung dari repository GitHub (bukan dari registry npm).

Method 1 — GitHub (Recommended)

```bash
npm install github:rabbaniembunarjuna-rgb/BAILEYS
```

Catatan: tetap memakai npm CLI, tetapi paketnya diambil dari GitHub, bukan registry npm. Nama paketnya tetap `@axo_cuy/baileys` sesuai `package.json`.

Atau tambahkan ke `package.json`:

```json
{
  "dependencies": {
    "@axo_cuy/baileys": "github:rabbaniembunarjuna-rgb/BAILEYS",
    "jimp": "^1.6.1"
  }
}
```

Import the library in your main JavaScript file:

```javascript
const {
  default: makeWASocket,
  // Other Options
} = require("@axo_cuy/baileys");
```

Method 2 — Clone manual

Kalau mau edit source langsung:

```bash
git clone https://github.com/rabbaniembunarjuna-rgb/BAILEYS.git
cd BAILEYS
npm install
```

Lalu arahkan dependency bot ke folder tersebut:

```json
{
  "dependencies": {
    "@axo_cuy/baileys": "file:../BAILEYS",
    "jimp": "^1.6.1"
  }
}
```

---

⚙️ Requirements

· Node.js 20+
· Git
· Internet connection

---

✨ Features

· Improved connection handling
· Pairing Code Authentication
· QR Code Authentication
· Rich Message Support
· Extended WhatsApp Message Types
· LID & PN Support
· Username Fetching
· Group Management
· Participant Support
· Newsletter Support
· Enhanced Socket Configuration
· Multi-File Authentication
· Event Handling

---

🔐 Authentication

Supported authentication methods:

· QR Code Authentication
· Pairing Code Authentication
· Multi-File Auth State
· Session Management

---

💬 Messaging Support

Supported message types:

· Text Messages
· Image Messages
· Video Messages
· Audio Messages
· Document Messages
· Sticker Messages
· Rich Messages
· Interactive Messages
· Group Messages
· Newsletter Messages

---

👥 Participant Message

Example usage:

```javascript
await sock.sendMessage(m.chat, {
  text: "Axo #1"
}, {
  ptcp: true
});
```

The ptcp: true option provides additional participant-related message handling in compatible package versions.

---

⚡ Advanced Features

· LID & PN Conversion
· Username Fetching
· Participant Support
· Group Management
· Newsletter Support
· Enhanced Socket Configuration
· Event Handling
· Multi-Session Authentication
· Extended Messaging Support

---

🔄 Update Package

NPM Alias:

```bash
npm install @whiskeysockets/baileys@npm:@axo_cuy/baileys@latest
```

Direct Installation:

```bash
npm install @axo_cuy/baileys@latest
```

---

⚠️ Important Notes

· Use only one installation method.
· Keep your WhatsApp session credentials private.
· Make sure your Node.js version meets the package requirements.
· Check compatibility before updating.
· Some additional features may depend on the installed package version.

---

🆘 Support & Contact

Having trouble installing or configuring AXO BAILEYS?

Contact the developer for assistance.

· Developer: @broaxo
· Update Channel: @allinfoaxo

---

<p align="center">
  <b>🚀 AXO BAILEYS</b><br>
  Modified WhatsApp Web API By Axo Developer
  <br><br>
  Made with ❤️ by Axo Developer
</p>