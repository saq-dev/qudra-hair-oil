// =====================================================================
//  QUDRA HAIR OIL: sari website ki settings isi aik file mein hain.
//  Number, prices, products, text, FAQ sab yahan change karein.
// =====================================================================

export const site = {
  name: "Qudra Hair Oil",
  short: "Qudra",
  tagline: "Herbal hair oil",
  urduTagline: "قدرت کا تحفہ، آپ کے بالوں کے لیے",
  url: "https://www.qudrahairoil.com", // live domain (SEO, sitemap, link preview ke liye)

  // WhatsApp number: country code ke sath, bina + aur bina spaces/dashes.
  // Misal: 0300-1234567  ->  "923001234567"
  // TODO: client ka asal number yahan likhein.
  whatsapp: "920000000000",
  phoneDisplay: "0300-0000000", // website par dikhne wala number

  // Floating button aur header button se jo message pehle se likha aaye
  waGreeting: "Assalam o Alaikum! I want to order Qudra Hair Oil.",

  email: "", // optional, e.g. "info@qudrahairoil.com"
  socials: { Facebook: "", Instagram: "", TikTok: "" }, // khali = footer mein nahi dikhe ga

  // Delivery (sample: client se confirm karein)
  deliveryCharge: 200,
  freeDeliveryFrom: 2500,
  deliveryDays: "3–5 working days",

  // Asal prices daalne ke baad false kar dein
  showSampleNote: true,
};

export const announcements = [
  "Cash on delivery all over Pakistan",
  `Free delivery on orders over Rs ${site.freeDeliveryFrom.toLocaleString("en-US")}`,
  "Order in one minute on WhatsApp",
  `Delivered in ${site.deliveryDays}`,
];

export const nav = [
  ["#products", "Products"],
  ["#benefits", "Benefits"],
  ["#ingredients", "Ingredients"],
  ["#how-to-use", "How to use"],
  ["#faq", "FAQ"],
];

// Products: price aur "was" (cut price) rupees mein
export const products = [
  { id: "q100", name: "Qudra Herbal Hair Oil", size: "100 ml", count: 1, price: 899, was: 1199, tag: "Starter" },
  { id: "q200", name: "Qudra Herbal Hair Oil", size: "200 ml", count: 1, price: 1499, was: 1999, tag: "Regular" },
  { id: "q2x", name: "Qudra Duo Pack", size: "2 × 200 ml", count: 2, price: 2799, was: 3998, tag: "Pack of 2" },
  { id: "q3x", name: "Qudra Family Pack", size: "3 × 200 ml", count: 3, price: 3999, was: 5997, tag: "Best value" },
];

// Fayde (sample: client se confirm karein, sirf sach likhein)
export const benefits = [
  { icon: "root", title: "Helps reduce hair fall", text: "Regular scalp massage with herbs like amla and methi strengthens hair from the root." },
  { icon: "drop", title: "Deep nourishment", text: "A blend of coconut and almond oils soaks into dry, rough hair and softens it." },
  { icon: "leaf", title: "Helps with dandruff", text: "Kalonji and rosemary keep the scalp clean and calm, so flakes and itching ease off." },
  { icon: "spark", title: "Natural shine", text: "Hair looks smoother and shinier after a few weeks of steady use." },
  { icon: "shield", title: "Less breakage", text: "Oiled lengths tangle less and split less when you comb and style." },
  { icon: "wave", title: "Washes out easily", text: "A light mix that rinses out with one gentle shampoo." },
];

// Ingredients (sample: client se asal list mangwa kar update karein)
export const ingredients = [
  { icon: "amla", name: "Amla", ur: "آملہ", text: "Rich in vitamin C, a classic for strong roots." },
  { icon: "rosemary", name: "Rosemary", ur: "روزمیری", text: "Refreshes the scalp and supports healthy growth." },
  { icon: "kalonji", name: "Kalonji", ur: "کلونجی", text: "Black seed, used for generations against hair fall." },
  { icon: "methi", name: "Methi", ur: "میتھی", text: "Fenugreek seeds for thicker, fuller-looking hair." },
  { icon: "coconut", name: "Coconut oil", ur: "ناریل کا تیل", text: "Light base oil that softens and protects." },
  { icon: "almond", name: "Almond oil", ur: "بادام کا تیل", text: "Vitamin E for smooth, shiny lengths." },
];

export const steps = [
  { title: "Warm it", text: "Stand the bottle in warm water for a minute. Never microwave it." },
  { title: "Apply to the scalp", text: "Part your hair and apply with fingertips, section by section." },
  { title: "Massage", text: "Massage gently in small circles for 5 to 10 minutes." },
  { title: "Leave and wash", text: "Leave for 2 hours or overnight, then wash with a mild shampoo." },
];

export const faqs = [
  { q: "How do I place an order?", a: "Tap any “Order on WhatsApp” button, or fill in the order form. Your order opens in WhatsApp; send it and we confirm it there." },
  { q: "Is cash on delivery available?", a: "Yes. Cash on delivery is available all over Pakistan. You pay when the parcel reaches you." },
  { q: "How long does delivery take?", a: `Usually ${site.deliveryDays}, depending on your city.` },
  { q: "What are the delivery charges?", a: `Rs ${site.deliveryCharge}. Delivery is free on orders of Rs ${site.freeDeliveryFrom.toLocaleString("en-US")} or more.` },
  { q: "How often should I use it?", a: "Two to three times a week works best. Use it steadily for at least 6 to 8 weeks before judging results." },
  { q: "Who can use it?", a: "Men and women with any hair type. If you have sensitive skin, try a little on your inner arm a day before first use." },
];
