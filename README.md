# BizPay — Peer-to-Peer Community Micro-Economy & Payroll Prototype

[![Live Demo](https://img.shields.io/badge/demo-bizpay.novu.works-0f172a?style=flat-square)](https://bizpay.novu.works)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=flat-square&logo=bootstrap&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

> *"What if splitting a dinner bill, tipping a local street musician, or running small-business payroll felt as warm and effortless as sending a smile?"*

**Live Interactive Prototype:** **[bizpay.novu.works](https://bizpay.novu.works)** · [Explore on Novu Works](https://novu.works/#bizpay)  
**Maker:** **Fabián Vélez Vicente** (`@eresfavolosx`)

---

## 🤝 The Concept
Everyday exchanges between friends, neighbors, and local Caribbean SMBs often feel cold and fragmented. **BizPay** is a static frontend UI prototype exploring how community payments, on-site/online transactions, and multi-tier employee payroll management could look in a mobile-first web dashboard inspired by ATH Móvil Business.

---

## ⚙️ The Technology
- **HTML5 & Material Design Lite (MDL 1.2.1):** Responsive drawer layout, expandable search bar, data tables, and native `<dialog>` interaction across `index.html`, `Pages/Payments.html`, `Pages/Payroll.html`, and `Pages/Fulltime-details.html`.
- **Bootstrap & Custom CSS:** Responsive grid columns (`container`, `row`, `col-md-*`) paired with custom dashboard styling (`BizPay/styles.css`).
- **Vanilla JavaScript & jQuery:** Smooth anchor scrolling, hover state helpers, and modal triggers (`BizPay/Assets/JS/script.js` and inline page scripts), plus Add-to-Home-Screen metadata.

---

## 🌱 The Impact
- Explores an accessible, low-friction payment and payroll UX tailored for small businesses and community micro-economies in Puerto Rico.

---

## 🚀 Quick Start (Static Prototype)

```bash
git clone https://github.com/eresfavolosx/BizPay.git
cd BizPay
npx serve BizPay
```

## Release checks

The standalone prototype starts at `BizPay/index.html` and uses four pages with native help dialogs. The portfolio snapshot in `novuworks/subdomains/bizpay` adds invoice and history flows. Keep shared assets aligned and review intentional UI differences before updating either copy.

The browser workflow runs `node --test tests/browser.cjs` with Playwright and Chromium. It intercepts external requests and uses local files.
