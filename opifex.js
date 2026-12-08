#!/usr/bin/env node
const path = require("path");
const { spawnSync } = require("child_process");

const TOOLS = {
  "web-audit": ["../opifex-web-audit/opifex_web_audit.js", "HTTP başlık, SSL & DNS güvenlik denetimi"],
  "link-guard": ["../opifex-link-guard/opifex_link_guard.js", "Link yönlendirme & punycode analizi"],
  "meta-wipe": ["../opifex-meta-wipe/opifex_meta_wipe.js", "JPEG/PNG EXIF & GPS metadata temizleyici"],
  "stego": ["../opifex-stego/opifex_stego.js", "PNG LSB Steganografi (hide / reveal)"],
  "totp": ["../opifex-totp-cli/opifex_totp.js", "RFC 6238 2FA / TOTP kod üretici"],
  "shamir": ["../opifex-shamir-split/opifex_shamir.js", "Shamir Secret Sharing (split / combine)"],
  "honeypot": ["../opifex-honeypot-mini/opifex_honeypot.js", "Eğitim amaçlı mini HTTP Honeypot"],
  "sub-radar": ["../opifex-sub-radar/opifex_sub_radar.js", "Pasif crt.sh alt domain keşfi"],
  "mail-verify": ["../opifex-mail-verify/opifex_mail_verify.js", "E-posta, MX & SPF/DMARC doğrulayıcı"],
};

const [cmd, ...args] = process.argv.slice(2);
if (!cmd || !TOOLS[cmd]) {
  console.log("\x1b[95m  OPİFEX SEC SUITE — Hepsi Bir Arada Güvenlik Araç Kutusu\x1b[0m\n");
  console.log("  Kullanım: node opifex.js <komut> [argümanlar]\n");
  for (const [k, [, desc]] of Object.entries(TOOLS)) {
    console.log(`    \x1b[96m${k.padEnd(14)}\x1b[0m ${desc}`);
  }
  console.log("\n  Web: https://opifex.com.tr/\n");
  process.exit(0);
}

const scriptPath = path.resolve(__dirname, TOOLS[cmd][0]);
const res = spawnSync(process.execPath, [scriptPath, ...args], { stdio: "inherit" });
process.exit(res.status ?? 0);
