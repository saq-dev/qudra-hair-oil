# Qudra Hair Oil — Website (Next.js, sirf frontend)

Aik page ki website, sirf herbal hair oil ke liye. Order WhatsApp par aata hai:

- Har product par **"Order on WhatsApp"** button: product ka naam, size aur price likha hua message khulta hai.
- Neeche kone mein **floating WhatsApp button** jo seedha number ka inbox kholta hai.
- **Order form**: naam, phone, city, address, product, quantity. Total khud ban jata hai, aur
  "Send order on WhatsApp" dabane par poora order type ho kar WhatsApp mein khulta hai.
- Sections: Products, Benefits, Ingredients, How to use, Order, FAQ, Footer.
- Mobile par bhi theek chalti hai.

## 1. Sab se pehle: number aur prices

Sirf aik file edit karni hai: **`lib/site.js`**

```js
whatsapp: "920000000000",     // <- client ka number: 0300-1234567 => "923001234567"
phoneDisplay: "0300-0000000", // <- website par dikhne wala number
```

Isi file mein products (size, price, cut price), delivery charges, ingredients, FAQ hain.
Asal prices daalne ke baad `showSampleNote: false` kar dein.

**Zaroori:** benefits aur ingredients abhi sample hain. Client se asal ingredient list aur
jo claims wo karna chahte hain, confirm karein. Fake reviews na lagayein — asal reviews milein to add karein.

## 2. Computer par chalana

```bash
npm install
```

```bash
npm run dev
```

Browser mein `http://localhost:3000` kholein.

## 3. Build

```bash
npm run build
```

Is se `out/` folder banta hai — yahi poori website hai (sirf HTML/CSS/JS, server ki zaroorat nahi).

## 4. Free hosting par deploy

**Abhi live hai (GitHub Pages — free):**

- Site: https://saq-dev.github.io/qudra-hair-oil/
- Code: https://github.com/saq-dev/qudra-hair-oil
- Pages ka source: `gh-pages` branch (build ki hui `out/` folder isi branch mein jati hai)

Site update karne ka tareeqa (`main` par kaam karne ke baad):

```bash
npm run build          # ya: NEXT_PUBLIC_BASE_PATH=/qudra-hair-oil npm run build
```

`gh-pages` branch par `out/` ka content push kar dein. Behtar ye hai ke **auto-deploy** on
kar lein — aik dafa ye command chalayein:

```bash
gh auth refresh -s workflow
```

Phir `.github/workflows/deploy.yml` commit kar ke push karein, aur repo Settings → Pages →
Source = **GitHub Actions** set kar dein. Us ke baad har push par site khud build aur deploy ho jayegi.

> **basePath:** GitHub Pages project site `/qudra-hair-oil` subpath par chalti hai, is liye build
> ke waqt `NEXT_PUBLIC_BASE_PATH` set hota hai (`next.config.mjs` dekhein). Apna domain lagane ke
> baad ye khali rakhein — tab site root `/` par hoti hai.

**Doosre free options:**

**A) Cloudflare Pages (business use allowed, unlimited bandwidth)**
1. dash.cloudflare.com → Workers & Pages → Create → Pages → Connect to Git → repo select.
2. Build command: `npm run build` · Output directory: `out` → Deploy.
3. Link milega: `qudra-hair-oil.pages.dev` (root par, is liye basePath ki zaroorat nahi).

**B) Netlify (sab se aasaan, GitHub ki bhi zaroorat nahi)**
1. `npm run build` chalayein.
2. app.netlify.com/drop kholein, account banayein, `out` folder drag & drop kar dein. Bas.

**C) Vercel**
GitHub repo → vercel.com → Add New Project → Import → Deploy (settings khud detect ho jati hain).
Note: Vercel ka free (Hobby) plan sirf personal/non-commercial use ke liye hai. Dukaan ki site ke
liye Cloudflare Pages ya Netlify behtar hai.

## 5. Domain lagana (qudrahairoil.com / qudrahairoil.pk)

1. Domain khareedein (.com: Namecheap / GoDaddy / koi Pakistani reseller. .pk: PKNIC ya reseller).
2. Hosting dashboard mein **Custom domains → Add domain** → `qudrahairoil.com` likhein.
3. Hosting jo DNS records batayegi (A / CNAME, ya Cloudflare ke nameservers), wo domain wale panel
   ke DNS settings mein daal dein. 1–24 ghante mein site domain par live ho jati hai, SSL (https) free.
4. Dono domain hon to `.pk` ko `.com` par redirect kar dein.

## 6. Client (Saqlain bhai) se kya mangwana hai

1. Logo (PNG ya SVG). Na ho to banwana parega.
2. Orders wala WhatsApp number.
3. Product ki photos: achi roshni, saada/white background, har size ki alag.
4. Sizes aur prices (asal price + discount price).
5. Ingredients ki asal list.
6. Fayde jo wo bolna chahte hain (sirf sach — jo product waqai karta hai).
7. Istemal ka tareeqa.
8. Delivery: charges, free delivery kitne ke order par, kitne din, COD haan/nahi.
9. Facebook / Instagram / TikTok links, email (agar hai).
10. Asal customer reviews (optional).
11. Domain: .com, .pk ya dono.

## Code ka structure (component-based)

```
lib/
  site.js              <- SARI settings: number, prices, products, text, FAQ (sirf yahi edit karein)
  utils.js             <- WhatsApp link, Rs format, order message, totals
app/
  layout.js            <- fonts, SEO (title, Google, link preview), floating button
  page.js              <- sections ko jorta hai
  globals.css          <- colors (design tokens) + scroll animation
  robots.js, sitemap.js, icon.svg
components/
  layout/   AnnouncementBar (chalti patti), Header (sticky menu), Footer
  sections/ Hero, Products, Benefits, Ingredients, HowToUse, Order, Faq
  product/  ProductCard, OrderForm
  ui/       Button, WhatsAppButton, FloatingWhatsApp, SectionHead, Icon, Logo, ScrollReveal
  art/      Sprite, Shapes, HeroArt, ProductArt, IngredientArt (SVG drawings)
public/
  og.jpg               <- WhatsApp/Facebook par link share karne par jo tasveer aati hai
```

Har component ki apni `.module.css` file hai, is liye aik section ka style doosre ko kharab nahi karta.

## Floating WhatsApp button

`components/ui/FloatingWhatsApp.js`: neeche daayein kone mein. Click karne par seedha client ke
number ki WhatsApp chat (inbox/DM) khulti hai, message pehle se likha hota hai (`site.waGreeting`).
7 second baad aik chhota chat bubble aata hai jo 12 second baad khud chala jata hai, aur band
karne ke baad dobara nahi aata.

## Animations

- Upar chalti hui announcement patti (hover par rukti hai)
- Hero: text aur bottles page khulte hi upar aate hain, bottles halka sa tairti hain, patte hilte hain
- Scroll par har section fade/slide ho kar aata hai (aik hi halka observer)
- Product card hover: card upar uthta hai, bottles ghoomti hain, button par chamak
- How to use: jorne wali line scroll par "draw" hoti hai
- Order form: total badalne par number "bump" karta hai, khali field par halka sa shake
- FAQ: smooth khulta/band hota hai, plus ka nishan ghoomta hai
- Floating WhatsApp: pulse rings, icon hilta hai, chat bubble mein typing dots
- Jin users ne phone mein "reduce motion" on kiya hai un ke liye animations khud band ho jati hain

## Performance

- Saari tasveerein SVG (koi heavy image nahi). Bottle aik dafa define hoti hai, phir reuse (`art/Sprite.js`)
- Sirf 4 cheezein browser mein JS chalati hain: Header, OrderForm, FloatingWhatsApp, ScrollReveal. Baqi sab static HTML
- Fonts site ke sath hi serve hote hain, Urdu font preload nahi hota
- Static export: koi server nahi, free hosting par chalti hai
