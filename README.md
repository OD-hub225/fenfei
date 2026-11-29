# fanfei — online store for Sudan

A complete, bilingual (English / العربية) online store priced in Sudanese pounds (SDG).
It is a plain HTML/CSS/JavaScript website — no build step, no server — so it runs on **GitHub Pages** for free.

## What's included

- Home page with animated hero slider, flash deals with a live countdown, categories, winning products, group buy, coupons, trending, top sellers and new arrivals
- 7 categories and 63 products with ratings, reviews, sizes and colors
- Search with live suggestions (English and Arabic), filters and sorting
- Product pages with photo zoom, delivery estimate for the customer's city, reviews and "Buy now"
- Cart drawer and cart page, coupon codes, free-delivery progress bar
- One-page checkout: address for **13 states of Sudan** (plus any other town or village), standard or express delivery, and payment with **Bankak, Cashi, Bravo, O-Cash, Fawry or cash on delivery** (shown with each app's official icon)
- When an order is placed, WhatsApp opens with a full **order receipt** addressed to the store owner (see "Receiving orders")
- Order confirmation, print invoice, order tracking, cancel and re-order
- Sign up / sign in, account page (orders, addresses, profile, password), wishlist
- About, Contact, FAQ, Policies and a friendly 404 page
- Fully responsive (phone, tablet, desktop) and right-to-left layout for Arabic

## Put it online with GitHub Pages

1. Create a free account at <https://github.com> and click **New repository**. Name it, for example, `fanfei`, set it to **Public** and click **Create repository**.
2. On the new repository page click **uploading an existing file**.
3. Unzip `fanfei-website.zip` on your computer, open the folder, select **everything inside it** (including the `assets` folder, `index.html`, `404.html` and `.nojekyll`) and drag it into the upload area. Click **Commit changes**.
   - Tip: `.nojekyll` is a hidden file. If you can't see it, it's fine to skip it.
4. Go to **Settings → Pages**. Under **Build and deployment** choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
5. Wait one or two minutes. Your store will be live at `https://YOUR-USERNAME.github.io/fanfei/`.

To use your own domain (for example `fanfei.sd`), add it under **Settings → Pages → Custom domain**.

## Make it yours — edit `assets/js/config.js`

Open the file on GitHub (click it, then the pencil icon), change the values and click **Commit changes**:

| Setting | What to change |
| --- | --- |
| `orderWhatsapp`, `ownerName` | The WhatsApp number that receives order receipts (now `24912743344`) and the name the receipt is addressed to (now `Tarig Alnaeem`) |
| `contact.phone`, `contact.whatsapp`, `contact.email` | Your phone, WhatsApp number for customer questions (digits only, no "+") and email |
| `payments` | Your real **account names and numbers** for Bankak, Cashi, Bravo, O-Cash and Fawry. Delete any method you don't use. Each one's logo is in `assets/img/pay/`. |
| `delivery` | Delivery fees (SDG), delivery days per zone and the free-delivery amount |
| `coupons` | Coupon codes, their discount and minimum order |
| `orderEndpoint` | Optional — see "Receiving orders" below |
| `social` | Links to your Facebook, Instagram or TikTok (leave empty to hide) |

> ⚠️ The email and the payment **account numbers** in `config.js` are still **placeholders**. Replace them before you share the store.

## Receiving orders

GitHub Pages only hosts files; it has no database. That's why the store works like this:

1. When a customer taps **Place order**, WhatsApp opens on their phone with a ready-made **order receipt** to `orderWhatsapp`. It starts with "Dear Tarig Alnaeem, You received a new order on fanfei." and lists the order number and date, the customer's name and phone, the delivery location (state, city, area, street, notes), every cart item with quantity and price, subtotal, coupon, delivery fee, total, and the payment method with the transaction number. The customer only has to tap **Send**. The confirmation page also has a **Send receipt on WhatsApp** button in case WhatsApp didn't open.
2. **Recommended:** also get every order by email automatically. Create a free form at <https://formspree.io>, copy its endpoint (it looks like `https://formspree.io/f/abcdwxyz`) and paste it into `orderEndpoint` in `config.js`.

Customer accounts, wishlists, carts and order history are saved in the customer's own browser. That works well for a first version. When you're ready to grow, the same design can be connected to a real backend (for example Firebase or Supabase) so accounts and orders are stored centrally.

## Edit products and categories — `assets/js/data.js`

Each product looks like this:

```js
{ id: 'fa4', cat: 'fashion', brand: 'Urban Nile', img: '1603808033192-082d6919d3e1',
  price: 24900, old: 41500, rating: 4.8, reviews: 3104, sold: 6200, stock: 60, tags: ['flash', 'winning'],
  sizes: ['39', '40', '41', '42', '43', '44'],
  name: { en: 'Fashion Sneakers', ar: 'حذاء رياضي عصري' },
  desc: { en: '…', ar: '…' } }
```

- `price` is the selling price and `old` the price before discount (both in SDG).
- `tags`: `flash` (Flash deals), `winning` (Winning products), `new` (New arrivals), `trending` (Trending).
- `group: { price, need, joined }` adds a product to **Group buy**.
- `img` is an Unsplash photo id. To use **your own photos**, put them in `assets/img/` and write the path instead, e.g. `img: 'assets/img/my-shoe.jpg'` (square photos look best).
- The `id` must be unique. Every product needs both an English and an Arabic name and description.

States and cities of Sudan are at the bottom of `data.js`. Each state has a delivery zone (A, B or C) that matches the fees in `config.js`.

## Edit text — `assets/js/i18n.js`

All interface text is in English (`en`) and Arabic (`ar`). Change any sentence in both languages.

## Files

```
index.html          the page shell
404.html            sends unknown links back to the store
.nojekyll           tells GitHub Pages to serve the files as they are
assets/css/style.css
assets/js/config.js store settings (contact, payments, delivery, coupons)
assets/js/data.js   categories, products, states and cities
assets/js/i18n.js   English and Arabic text
assets/js/app.js    the store logic
assets/img/         logo icon and hero image
assets/img/pay/     official icons of the payment apps
```

Product photos are loaded from Unsplash (free to use). If a photo ever fails to load, a neat placeholder is shown instead.
