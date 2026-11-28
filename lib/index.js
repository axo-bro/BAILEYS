import makeWASocket from './Socket/index.js';
import chalk from "chalk";

console.log(chalk.hex("#8b5cf6")(`

  @axo_cuy/baileys
  ─────────────────────────────

  Advanced WhatsApp Web API library
  for modern bot development.

  • Custom Socket
  • Pairing Support
  • Rich Messages
  • Latest Updates

  Version  : 5.0.1
  Release  : 16 November 2026
  Channel  : https://t.me/allinfoaxo

`));
console.log(chalk.gray("  Developed by Axo Developer — t.me/broaxo\n"));

export * from '../WAProto/index.js';
export * from './Utils/index.js';
export * from './Types/index.js';
export * from './Defaults/index.js';
export * from './WABinary/index.js';
export * from './WAM/index.js';
export * from './WAUSync/index.js';
export * from './Store/index.js';
export { makeWASocket };
export default makeWASocket;
//# sourceMappingURL=index.js.map
export * as MessageBuilder from './Socket/MessageBuilder.js';
export { default as MB } from './Socket/MessageBuilder.js';