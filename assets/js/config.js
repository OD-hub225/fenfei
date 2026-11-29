/* ==========================================================================
   fanfei — store settings
   Edit this file to change contact details, payment accounts,
   delivery fees and coupon codes. No other file needs to change.
   ========================================================================== */
window.FF_CONFIG = {
  storeName: 'fanfei',

  /* New orders: the customer's WhatsApp opens with a full order receipt addressed to this
     person and number (international format, digits only, no "+"). */
  orderWhatsapp: '249912743344',
  ownerName: 'Tarig Alnaeem',

  /* Contact details (shown in the footer, contact page and order page).
     whatsapp: international format, digits only, no "+" (e.g. 249912345678). */
  contact: {
    phone: '+249 912 743 344',
    whatsapp: '249912743344',
    email: 'support@fanfei.sd',
    address: { en: 'Khartoum, Sudan', ar: 'الخرطوم، السودان' },
    hours: { en: 'Every day, 8:00 AM – 10:00 PM', ar: 'يومياً من 8:00 صباحاً حتى 10:00 مساءً' }
  },

  /* Optional: receive every new order by email.
     Create a free form at https://formspree.io, copy its endpoint
     (looks like https://formspree.io/f/abcdwxyz) and paste it here.
     Leave empty ('') to turn it off. Customers can always send the order on WhatsApp too. */
  orderEndpoint: '',

  /* Optional social links. Leave a value empty ('') to hide its icon. */
  social: {
    facebook: '',
    instagram: '',
    tiktok: ''
  },

  /* Delivery zones. Every state in data.js belongs to zone A, B or C.
     fee is in SDG; days is the [min, max] delivery estimate. */
  delivery: {
    freeThreshold: 150000,
    expressExtra: 5000,
    zones: {
      A: { fee: 3000, days: [1, 2], expressDays: [0, 1] },
      B: { fee: 6000, days: [2, 4], expressDays: [1, 2] },
      C: { fee: 9000, days: [4, 7], expressDays: [2, 4] }
    }
  },

  /* Payment methods. Replace the account names and numbers with your real ones.
     type "transfer" asks the customer for the transaction number after paying.
     logo: the app's official icon (from the App Store / Google Play listing). */
  payments: [
    { id: 'bankak', type: 'transfer', color: '#D7191F', logo: 'assets/img/pay/bankak.png',
      name: { en: 'Bankak', ar: 'بنكك' },
      sub: { en: 'Bank of Khartoum app', ar: 'تطبيق بنك الخرطوم' },
      accountName: 'fanfei Trading Co.', accountNumber: '1234567' },
    { id: 'cashi', type: 'transfer', color: '#F5A400', logo: 'assets/img/pay/cashi.png',
      name: { en: 'Cashi', ar: 'كاشي' },
      sub: { en: 'Mobile wallet', ar: 'محفظة إلكترونية' },
      accountName: 'fanfei', accountNumber: '0912345678' },
    { id: 'bravo', type: 'transfer', color: '#4B3F8F', logo: 'assets/img/pay/bravo.png',
      name: { en: 'Bravo', ar: 'برافو' },
      sub: { en: 'Bravo Sudan Pay app', ar: 'تطبيق برافو للدفع' },
      accountName: 'fanfei', accountNumber: '0912345678' },
    { id: 'ocash', type: 'transfer', color: '#2E7D32', logo: 'assets/img/pay/ocash.png',
      name: { en: 'O-Cash', ar: 'أوكاش' },
      sub: { en: 'Omdurman National Bank', ar: 'بنك أم درمان الوطني' },
      accountName: 'fanfei Trading Co.', accountNumber: '7654321' },
    { id: 'fawry', type: 'transfer', color: '#5B1A8C', logo: 'assets/img/pay/fawry.png',
      name: { en: 'Fawry', ar: 'فوري' },
      sub: { en: 'Faisal Islamic Bank (Sudan)', ar: 'بنك فيصل الإسلامي السوداني' },
      accountName: 'fanfei Trading Co.', accountNumber: '1122334' },
    { id: 'cod', type: 'cod', color: '#0E9F9A',
      name: { en: 'Cash on delivery', ar: 'الدفع عند الاستلام' },
      sub: { en: 'Pay when your order arrives', ar: 'ادفع عند وصول طلبك' } }
  ],

  /* Coupon codes.
     percent: value% off (capped at max). fixed: value SDG off. freeship: free standard delivery.
     min: minimum order subtotal in SDG. */
  coupons: {
    WELCOME10: { type: 'percent', value: 10, max: 20000, min: 30000,
      label: { en: '10% off your first order', ar: 'خصم 10% على طلبك الأول' } },
    FANFEI5K: { type: 'fixed', value: 5000, min: 50000,
      label: { en: 'SDG 5,000 off orders over SDG 50,000', ar: 'خصم 5,000 ج.س على الطلبات فوق 50,000 ج.س' } },
    FREEDEL: { type: 'freeship', min: 20000,
      label: { en: 'Free delivery on orders over SDG 20,000', ar: 'توصيل مجاني للطلبات فوق 20,000 ج.س' } }
  }
};
