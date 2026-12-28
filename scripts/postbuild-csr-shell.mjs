// `ng build` sonrası çalışır (npm run build). Statik çıktıda önceden render edilmeyen her sayfa (fiyatlar, fatura oluştur,
// yasal metinler, önieksiz ülke sayfaları...) Firebase rewrite'ı ile index.csr.html kabuğunu alır. Kabuk ana sayfanın
// canonical/hreflang/og:url etiketlerini taşırsa, bu sayfaların hepsi ham HTML'de "kopya, standart sayfa = /" görünür.
//  - index.html: kabuğun dokunulmamış kopyası; Firebase "/" adresi için bunu sunar (ana sayfa canonical + hreflang korunur).
//  - index.csr.html: canonical, hreflang alternatifleri ve og:url çıkarılır; doğru değerleri SeoService tarayıcıda yazar.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const dir = new URL('../dist/OdivonFaturaPro/browser/', import.meta.url);
const shellUrl = new URL('index.csr.html', dir);
const homeUrl = new URL('index.html', dir);

const shell = readFileSync(shellUrl, 'utf8');
if (existsSync(homeUrl)) throw new Error('index.html zaten var: "/" önceden render ediliyorsa bu betik gözden geçirilmeli.');
writeFileSync(homeUrl, shell);

const stripped = shell
  .replace(/^[ \t]*<link rel="canonical"[^>]*>\r?\n?/gm, '')
  .replace(/^[ \t]*<link rel="alternate" hreflang="[^"]*"[^>]*>\r?\n?/gm, '')
  .replace(/^[ \t]*<meta property="og:url"[^>]*>\r?\n?/gm, '');
if (/rel="canonical"|hreflang=|og:url/.test(stripped)) throw new Error('index.csr.html içinde canonical/hreflang/og:url kaldı.');
writeFileSync(shellUrl, stripped);
console.log('postbuild: index.html (ana sayfa) yazıldı, index.csr.html kabuğundan canonical/hreflang/og:url çıkarıldı.');
