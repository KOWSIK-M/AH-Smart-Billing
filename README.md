# AH Smart Billing

Telugu-first billing PWA for Anjaneya Herbals.

- Product catalogue is bundled as static JavaScript data in `src/main.js` (142 products); the original Excel workbook is not read by the deployed app.
- Telugu product search and browser speech recognition (te-IN).
- Quantity editing, item removal, and automatic bill totals.
- Printable receipt using the phone/browser print dialog.
- Current bill is stored locally in the browser; there is no server-side billing history in this MVP.

## Run

```bash
npm install
npm run dev
npm run build
```

Speech recognition requires microphone permission and HTTPS. Recognition quality varies by device and background noise; verify every matched product before printing. Printing uses the system print dialog; direct Bluetooth printer control is not included.