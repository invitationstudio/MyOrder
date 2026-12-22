# Gold Order Manager

## GitHub Pages वर live करणे
1. github.com वर नवीन **Public** repository बनवा (उदा. `gold-orders`).
2. **Add file → Upload files** मधून या सर्व files upload करा (folder न करता, सगळ्या बाहेरच): `index.html`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`. मग **Commit changes**.
3. **Settings → Pages → Source: Deploy from a branch → Branch: main, /(root) → Save**.
4. 1-2 मिनिटांनी पत्ता मिळेल: `https://<username>.github.io/gold-orders/`

## Install आणि offline
- Link एकदा internet असताना उघडा. मग app मध्ये **Settings → Install web app**.
- त्यानंतर internet शिवाय चालते. WhatsApp वर पाठवायला internet लागेल.

## डेटा आणि backup
- ऑर्डर आणि फोटो फक्त त्या फोनच्या browser मध्ये साठतात. GitHub वर जात नाहीत.
- दुसऱ्या फोनवर आपोआप दिसत नाहीत. **Settings → Take backup** वारंवार घ्या.
- Browser data clear केला किंवा app काढले तर डेटा जाऊ शकतो.

## Update करताना
नवीन files upload करा आणि `sw.js` मधील `VERSION` बदला (उदा. `gold-v2`).
