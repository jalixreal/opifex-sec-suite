<div align="center">

# OPİFEX SEC SUITE

**9 Bağımsız Siber Güvenlik & Gizlilik Aracını Tek Çatıda Toplayan Ana CLI**

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Zero Deps](https://img.shields.io/badge/Dependencies-Zero-8B5CF6?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)
[![Opifex](https://img.shields.io/badge/Web-opifex.com.tr-7C3AED?style=for-the-badge)](https://opifex.com.tr/)

</div>

---

## Önizleme

<div align="center">
  <img src="preview.svg" alt="OPİFEX SEC SUITE Önizleme" width="100%" />
</div>

## Özellikler

- **9 Modül Tek Komutta:** `web-audit`, `link-guard`, `meta-wipe`, `stego`, `totp`, `shamir`, `honeypot`, `sub-radar`, `mail-verify`
- **Sıfır Harici Bağımlılık:** Yalnızca Node.js yerleşik modülleriyle yüksek hızda çalışır
- **Tek Tip Opifex Arayüzü:** Tüm alt araçlar tutarlı terminal çıktısı ve renkli raporlama sunar

## Kullanım

```bash
node opifex.js web-audit https://opifex.com.tr
node opifex.js link-guard https://ornek.com
node opifex.js meta-wipe foto.jpg
node opifex.js stego hide girdi.png gizli.png "mesaj" parola
node opifex.js totp JBSWY3DPEHPK3PXP
node opifex.js shamir split 5 3 "gizli"
node opifex.js honeypot 8088
node opifex.js sub-radar opifex.com.tr
node opifex.js mail-verify test@ornek.com
```

## Lisans

Bu proje [MIT Lisansı](LICENSE) ile lisanslanmıştır.

---

<div align="center">

⚡ **[Opifex](https://opifex.com.tr/)** tarafından geliştirildi · **[opifex.com.tr](https://opifex.com.tr/)**

</div>
