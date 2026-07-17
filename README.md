# ☕ ADC Cafe & Restaurant — Smart Ordering Website

**Fresh Taste • Fast Service**

A fully functional food ordering website with cart, checkout, UPI QR payment,
and automatic WhatsApp order forwarding (to **+91 88732 83964**).

---

## 🎯 THE EASIEST WAY (works on EVERY device)

This project builds into **ONE single file**: `dist/index.html`.
That one file contains everything (design + code + images). You can open it
directly in any browser — **no internet, no server, nothing else needed.**

### ✅ On Windows / Mac / Laptop
1. Run the build once (see "Build" section below), OR use the `index.html`
   that's already inside the `dist` folder.
2. **Double-click `dist/index.html`** → it opens in your browser. Done!

### ✅ On Android Phone / iPhone / iPad / Tablet
1. Copy the file `dist/index.html` to your phone (via WhatsApp, email,
   Google Drive, or USB cable).
2. Open your **Files** app → tap `index.html` → choose **Open with Chrome/Safari**.
3. The full website opens instantly. You can even "Add to Home Screen" so it
   looks like a real app icon. 📱

> 💡 Tip: To share with customers, just send them the `dist/index.html` file,
> or upload it to any free host (Netlify, GitHub Pages, Vercel) and share the link.

---

## 🛠️ HOW TO BUILD IT YOURSELF (Terminal)

You only need this if you want to change the code. You must have **Node.js**
installed first → download from https://nodejs.org (get the "LTS" version).

Open a terminal (Command Prompt / PowerShell on Windows, Terminal on Mac) in
the project folder and run:

```bash
# 1. Install everything (only needed the first time)
npm install

# 2a. Live preview while editing (auto-refreshes)
npm run dev
#   → then open the link it shows, e.g. http://localhost:5173

# 2b. OR build the final single-file website
npm run build
#   → creates dist/index.html  (this is the file you share/open anywhere)

# 3. Preview the built version locally (optional)
npm run preview
```

---

## 📱 VIEW ON YOUR PHONE OVER WIFI (while using `npm run dev`)

Want to test on your phone while the laptop runs the dev server?

1. Make sure the phone and laptop are on the **same WiFi**.
2. Start the server so other devices can reach it:
   ```bash
   npm run dev -- --host
   ```
3. It will print a **"Network"** address like `http://192.168.1.5:5173`.
4. Type that exact address into your phone's browser. 🎉

---

## 📂 Project Structure

```
├── index.html              ← app entry (dev)
├── src/
│   ├── App.tsx             ← main app
│   ├── data/menu.ts        ← all menu items, prices, WhatsApp number
│   ├── hooks/useCart.ts    ← cart logic + localStorage
│   └── components/         ← Header, Hero, Menu, Cart, Checkout, Sections
├── public/images/hero.jpg  ← hero background
└── dist/index.html         ← ★ THE FINAL SINGLE FILE to open anywhere ★
```

---

## ⚙️ Quick Settings (edit `src/data/menu.ts`)

| What              | Where                                   |
|-------------------|-----------------------------------------|
| WhatsApp number   | `WHATSAPP_NUMBER = "918873283964"`      |
| Menu items/prices | the big `menu` array                    |
| Delivery fee      | `DELIVERY_FEE = 0` (currently free)     |

After any edit, run `npm run build` again to refresh `dist/index.html`.

---

Made with ❤️ for **ADC Cafe & Restaurant**.
