import { startMr Alvin🥷🇺🇲. | Tech, onMessages, sendText } from './mralvintech.js';

const sock = await startMr Alvin🥷🇺🇲. | Tech({ printQR: true, browserName: 'mralvintech });

onMessages(sock, async ({ sock, text, jid }) => {
  await sendText(sock, jid, `Echo: ${text}`);
});

console.log('🤖 QR mode active. Scan the QR code.');
