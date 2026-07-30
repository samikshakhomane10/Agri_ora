import { useState } from "react";
import { useParams } from "react-router-dom";
import "./Products.css";

function ProductsPage({ language: propLanguage }) {
  const { category } = useParams();

  const language = propLanguage || localStorage.getItem("language") || "en";

const [search, setSearch] = useState("");

const text = {
en: {
fruitsTitle: "🍎 Fresh Fruits",
fruitsDesc: "Naturally sweet & farm fresh fruits",
grainsTitle: "🌾 Fresh Grains",
grainsDesc: "Healthy & nutritious grains",
organicTitle: "🌿 Organic Products",
organicDesc: "Pure, natural & organic products",
seedsTitle: "🌱 Quality Seeds",
seedsDesc: "Quality seeds for better farming",
dairyTitle: "🥛 Fresh Dairy Products",
dairyDesc: "Fresh & nutritious dairy products",
vegetablesTitle: "🌱 Fresh Vegetables",
vegetablesDesc: "Handpicked & farm fresh vegetables",
search: "Search",
items: "Items",
inStock: "In Stock",
outOfStock: "Out of Stock",
},

hi: {
  fruitsTitle: "🍎 ताज़े फल",
  fruitsDesc: "प्राकृतिक रूप से मीठे और खेतों से ताज़े फल",
  grainsTitle: "🌾 ताज़े अनाज",
  grainsDesc: "स्वस्थ और पौष्टिक अनाज",
  organicTitle: "🌿 जैविक उत्पाद",
  organicDesc: "शुद्ध, प्राकृतिक और जैविक उत्पाद",
  seedsTitle: "🌱 गुणवत्तापूर्ण बीज",
  seedsDesc: "बेहतर खेती के लिए गुणवत्तापूर्ण बीज",
  dairyTitle: "🥛 ताज़े डेयरी उत्पाद",
  dairyDesc: "ताज़े और पौष्टिक डेयरी उत्पाद",
  vegetablesTitle: "🌱 ताज़ी सब्ज़ियाँ",
  vegetablesDesc: "चुनी हुई और खेतों से ताज़ी सब्ज़ियाँ",
  search: "खोजें",
  items: "उत्पाद",
  inStock: "स्टॉक में उपलब्ध",
  outOfStock: "स्टॉक में उपलब्ध नहीं",
},

mr: {
  fruitsTitle: "🍎 ताजी फळे",
  fruitsDesc: "नैसर्गिकरित्या गोड आणि शेतातून आलेली ताजी फळे",
  grainsTitle: "🌾 ताजे धान्य",
  grainsDesc: "आरोग्यदायी आणि पौष्टिक धान्य",
  organicTitle: "🌿 सेंद्रिय उत्पादने",
  organicDesc: "शुद्ध, नैसर्गिक आणि सेंद्रिय उत्पादने",
  seedsTitle: "🌱 दर्जेदार बियाणे",
  seedsDesc: "चांगल्या शेतीसाठी दर्जेदार बियाणे",
  dairyTitle: "🥛 ताजी दुग्धजन्य उत्पादने",
  dairyDesc: "ताजी आणि पौष्टिक दुग्धजन्य उत्पादने",
  vegetablesTitle: "🌱 ताज्या भाज्या",
  vegetablesDesc: "निवडक आणि शेतातून आलेल्या ताज्या भाज्या",
  search: "शोधा",
  items: "उत्पादने",
  inStock: "स्टॉकमध्ये उपलब्ध",
  outOfStock: "स्टॉकमध्ये उपलब्ध नाही",
},

};

const t = text[language] || text.en;

const makeProducts = (names, prices, prefix) =>
names.map((name, index) => ({
  name,
  price: prices[index] || 40,
  available: true,
  image: `/images/${prefix}${name.toLowerCase().replace(/ /g, "").replace(/-/g, "")}.png`,
}));

const data = {
Vegetables: [
{ name: "Tomato", price: 30, available: true, image: "/images/tomato.png" },
{ name: "Potato", price: 30, available: true, image: "/images/potato.png" },
{ name: "Onion", price: 25, available: false, image: "/images/onion.png" },
{ name: "Brinjal", price: 50, available: true, image: "/images/brinjal.png" },
{ name: "Garlic", price: 70, available: true, image: "/images/garlic.png" },
{ name: "Ladyfinger", price: 40, available: false, image: "/images/ladyfinger.png" },
{ name: "Chilli", price: 40, available: false, image: "/images/chilli.png" },
{ name: "Cluster Beans", price: 30, available: true, image: "/images/clusterbeans.png" },
{ name: "Capsicum", price: 60, available: true, image: "/images/capsicum.png" },
{ name: "Carrot", price: 40, available: true, image: "/images/carrot.png" },
{ name: "Broccoli", price: 40, available: true, image: "/images/broccoli.png" },
{ name: "Cauliflower", price: 40, available: true, image: "/images/cauliflower.png" },
{ name: "Spinach", price: 40, available: true, image: "/images/spinach.png" },
{ name: "Beet", price: 40, available: true, image: "/images/beet.png" },
{ name: "Cucumber", price: 40, available: true, image: "/images/cucumber.png" },
{ name: "Eggplant", price: 40, available: true, image: "/images/eggplant.png" },
{ name: "Lettuce", price: 40, available: true, image: "/images/lettuce.png" },
{ name: "Pumpkin", price: 40, available: true, image: "/images/pumpkin.png" },
{ name: "Bitter Gourd", price: 40, available: true, image: "/images/bittergourd.png" },
{ name: "Bottle Gourd", price: 40, available: true, image: "/images/bottelgourd.png" },
{ name: "Coriander", price: 40, available: true, image: "/images/coriander.png" },
{ name: "Radish", price: 40, available: true, image: "/images/radish.png" },
{ name: "Cabbage", price: 40, available: true, image: "/images/cabbage.png" },
{ name: "Sweet Potato", price: 40, available: true, image: "/images/sweetpotato.png" },
{ name: "Ridge Gourd", price: 40, available: true, image: "/images/ridgegourd.png" },
{ name: "Turnip", price: 40, available: true, image: "/images/turnip.png" },
{ name: "Celery", price: 40, available: true, image: "/images/celery.png" },
{ name: "Corn", price: 40, available: true, image: "/images/corn.png" },
{ name: "Zucchini", price: 40, available: true, image: "/images/zucchini.png" },
{ name: "Snake Gourd", price: 40, available: true, image: "/images/snakegourd.png" },
{ name: "Green Beans", price: 40, available: true, image: "/images/greenbeans.png" },
{ name: "Asparagus", price: 40, available: true, image: "/images/asparagus.png" },
{ name: "Mushroom", price: 40, available: true, image: "/images/mushrooms.png" },
{ name: "Drumstick", price: 40, available: true, image: "/images/drumstick.png" },
{ name: "Curry Leaves", price: 40, available: true, image: "/images/curryleaves.png" },
{ name: "Colocasia Leaves", price: 40, available: true, image: "/images/colocasialeaves.png" },
{ name: "Ivy Gourd", price: 40, available: true, image: "/images/ivygourd.png" },
{ name: "Fenugreek Leaves", price: 40, available: true, image: "/images/fenugreek.png" },
{ name: "Mint Leaves", price: 40, available: true, image: "/images/mintleaves.png" },
{ name: "Spring Onion", price: 40, available: true, image: "/images/springonion.png" },
],

Fruits: [
  { name: "Apple", price: 120, available: true, image: "/images/apple.png" },
  { name: "Banana", price: 40, available: true, image: "/images/banana.png" },
  { name: "Mango", price: 80, available: true, image: "/images/mango.png" },
  { name: "Orange", price: 70, available: true, image: "/images/orange.png" },
  { name: "Grapes", price: 90, available: true, image: "/images/grapes.png" },
  { name: "Watermelon", price: 30, available: true, image: "/images/watermelon.png" },
  { name: "Strawberry", price: 150, available: true, image: "/images/strawberry.png" },
  { name: "Pineapple", price: 60, available: true, image: "/images/pineapple.png" },
  { name: "Kiwi", price: 110, available: true, image: "/images/kiwi.png" },
  { name: "Pear", price: 100, available: true, image: "/images/pear.png" },
  { name: "Peach", price: 120, available: true, image: "/images/peach.png" },
  { name: "Cherry", price: 200, available: true, image: "/images/cherry.png" },
  { name: "Papaya", price: 50, available: true, image: "/images/papaya.png" },
  { name: "Muskmelon", price: 40, available: true, image: "/images/muskmelon.png" },
  { name: "Lemon", price: 30, available: true, image: "/images/lemon.png" },
  { name: "Coconut", price: 40, available: true, image: "/images/coconut.png" },
  { name: "Pomegranate", price: 100, available: true, image: "/images/pomegranate.png" },
  { name: "Guava", price: 60, available: true, image: "/images/guava.png" },
  { name: "Plum", price: 120, available: true, image: "/images/plum.png" },
  { name: "Blueberry", price: 180, available: true, image: "/images/blueberry.png" },
  { name: "Avocado", price: 150, available: true, image: "/images/avocado.png" },
  { name: "Dragon Fruit", price: 120, available: true, image: "/images/dragonfruit.png" },
  { name: "Fig", price: 200, available: true, image: "/images/fig.png" },
  { name: "Dates", price: 180, available: true, image: "/images/dates.png" },
  { name: "Lychee", price: 150, available: true, image: "/images/lychee.png" },
  { name: "Jackfruit", price: 80, available: true, image: "/images/jackfruit.png" },
  { name: "Custard Apple", price: 100, available: true, image: "/images/custardapple.png" },
  { name: "Sapota", price: 60, available: true, image: "/images/sapota.png" },
  { name: "Tangerine", price: 80, available: true, image: "/images/tangerine.png" },
  { name: "Raspberry", price: 250, available: true, image: "/images/raspberry.png" },
  { name: "Blackberry", price: 250, available: true, image: "/images/blackberry.png" },
  { name: "Passion Fruit", price: 180, available: true, image: "/images/passionfruit.png" },
  { name: "Grapefruit", price: 90, available: true, image: "/images/grapefruit.png" },
  { name: "Apricot", price: 180, available: true, image: "/images/apricot.png" },
  { name: "Nectarine", price: 180, available: true, image: "/images/nectarine.png" },
  { name: "Cranberry", price: 220, available: true, image: "/images/cranberry.png" },
  { name: "Persimmon", price: 180, available: true, image: "/images/persimmon.png" },
  { name: "Star Fruit", price: 80, available: true, image: "/images/starfruit.png" },
  { name: "Mulberry", price: 200, available: true, image: "/images/mulberry.png" },
  { name: "Indian Gooseberry", price: 120, available: true, image: "/images/indiangooseberry.png" },
],

Grains: makeProducts(
  [
    "Rice", "Wheat", "Maize", "Barley", "Oats",
    "Millet", "Ragi", "Jowar", "Bajra", "Quinoa",
    "Brown Rice", "Basmati Rice", "Red Rice", "Black Rice",
    "Broken Rice", "Sorghum", "Buckwheat", "Amaranth",
    "Foxtail Millet", "Little Millet", "Kodo Millet",
    "Barnyard Millet", "Proso Millet", "Pearl Millet",
    "Finger Millet", "Corn Flour", "Wheat Flour", "Rice Flour",
    "Maida", "Semolina", "Poha", "Dalia", "Puffed Rice",
    "Rice Bran", "Wheat Bran", "Rye", "Spelt", "Triticale",
    "Einkorn", "Organic Grain",
  ],
  [
    60, 45, 35, 50, 100, 80, 70, 60, 55, 180,
    100, 120, 90, 180, 50, 60, 140, 150, 120, 110,
    100, 120, 100, 60, 70, 70, 55, 60, 50, 60,
    60, 70, 80, 50, 50, 90, 160, 100, 200, 150,
  ],
  ""
),

Organic: makeProducts(
  [
    "Organic Rice", "Organic Wheat", "Organic Sugar",
    "Organic Jaggery", "Organic Honey", "Organic Turmeric",
    "Organic Ginger", "Organic Garlic", "Organic Tomatoes",
    "Organic Potatoes", "Organic Carrots", "Organic Spinach",
    "Organic Apples", "Organic Bananas", "Organic Mangoes",
    "Organic Lemons", "Organic Coconut", "Organic Lentils",
    "Organic Chickpeas", "Organic Kidney Beans",
    "Organic Black Beans", "Organic Green Gram",
    "Organic Peanuts", "Organic Almonds", "Organic Cashews",
    "Organic Raisins", "Organic Dates", "Organic Green Tea",
    "Organic Coffee", "Organic Coconut Oil", "Organic Sesame Oil",
    "Organic Mustard Oil", "Organic Flax Seeds",
    "Organic Chia Seeds", "Organic Moringa Powder",
    "Organic Amla Powder", "Organic Neem Powder",
    "Organic Aloe Vera", "Organic Herbal Tea",
    "Organic Spices",
  ],
  [
    100, 80, 90, 100, 250, 180, 120, 150, 80, 70,
    100, 60, 180, 80, 150, 80, 100, 140, 130, 180,
    180, 150, 140, 700, 800, 350, 300, 250, 400, 300,
    350, 250, 180, 250, 300, 250, 200, 150, 300, 200,
  ],
  ""
),

Seeds: makeProducts(
  [
    "Tomato Seeds", "Brinjal Seeds", "Chilli Seeds",
    "Carrot Seeds", "Cucumber Seeds", "Pumpkin Seeds",
    "Bitter Gourd Seeds", "Bottle Gourd Seeds", "Okra Seeds",
    "Cabbage Seeds", "Cauliflower Seeds", "Broccoli Seeds",
    "Spinach Seeds", "Beetroot Seeds", "Radish Seeds",
    "Onion Seeds", "Capsicum Seeds", "Peas Seeds",
    "Corn Seeds", "Watermelon Seeds", "Muskmelon Seeds",
    "Papaya Seeds", "Mango Seeds", "Lemon Seeds",
    "Sunflower Seeds", "Sesame Seeds", "Mustard Seeds",
    "Coriander Seeds", "Fenugreek Seeds", "Basil Seeds",
    "Chia Seeds", "Flax Seeds", "Quinoa Seeds",
    "Alfalfa Seeds", "Lettuce Seeds", "Celery Seeds",
    "Mint Seeds", "Flower Seeds", "Coconut Seeds",
    "Organic Seeds",
  ],
  [
    50, 50, 60, 50, 50, 70, 60, 60, 50, 50,
    50, 60, 40, 50, 40, 60, 70, 60, 50, 80,
    80, 70, 100, 50, 80, 120, 80, 70, 60, 150,
    200, 150, 250, 180, 60, 80, 60, 100, 100, 200,
  ],
  ""
),

Dairy: makeProducts(
  [
    "Milk", "Buffalo Milk", "Cow Milk", "Curd",
    "Greek Yogurt", "Butter", "Ghee", "Paneer",
    "Cheese", "Cream", "Buttermilk", "Lassi",
    "Flavored Milk", "Milk Powder", "Condensed Milk",
    "Khoya", "Chaas", "Shrikhand", "Rabri", "Mawa",
    "Mozzarella Cheese", "Cheddar Cheese", "Cottage Cheese",
    "Goat Milk", "Goat Cheese", "Milkshake",
    "Chocolate Milk", "Strawberry Yogurt", "Mango Yogurt",
    "Vanilla Yogurt", "Organic Milk", "Fresh Cream",
    "Salted Butter", "Unsalted Butter", "Dairy Cream",
    "Probiotic Curd", "Fresh Cheese", "Milk Cream",
    "Farm Fresh Yogurt", "Organic Dairy",
  ],
  [
    60, 80, 60, 60, 120, 250, 600, 350, 400, 200,
    40, 60, 80, 300, 180, 400, 40, 250, 300, 400,
    450, 500, 350, 120, 600, 100, 90, 120, 120, 120,
    100, 220, 250, 260, 200, 100, 350, 180, 100, 150,
  ],
  ""
),

};

const products = data[category] || [];

const productTranslations = {
mr: {
Tomato: "टोमॅटो",
Potato: "बटाटा",
Onion: "कांदा",
Brinjal: "वांगी",
Garlic: "लसूण",
Ladyfinger: "भेंडी",
Chilli: "मिरची",
"Cluster Beans": "गवार",
Capsicum: "ढोबळी मिरची",
Carrot: "गाजर",
Broccoli: "ब्रोकोली",
Cauliflower: "फुलकोबी",
Spinach: "पालक",
Beet: "बीट",
Cucumber: "काकडी",
Eggplant: "वांगी",
Lettuce: "लेट्यूस",
Pumpkin: "भोपळा",
"Bitter Gourd": "कारले",
"Bottle Gourd": "दुधी भोपळा",
Coriander: "कोथिंबीर",
Radish: "मुळा",
Cabbage: "कोबी",
"Sweet Potato": "रताळे",
"Ridge Gourd": "दोडका",
Turnip: "शलगम",
Celery: "सेलेरी",
Corn: "मका",
Zucchini: "झुकीनी",
"Snake Gourd": "पडवळ",
"Green Beans": "फ्रेंच बीन्स",
Asparagus: "अॅस्पॅरॅगस",
Mushroom: "अळिंबी",
Drumstick: "शेवगा",
"Curry Leaves": "कढीपत्ता",
"Colocasia Leaves": "अळूची पाने",
"Ivy Gourd": "तोंडली",
"Fenugreek Leaves": "मेथी",
"Mint Leaves": "पुदिना",
"Spring Onion": "पातीचा कांदा",

  Apple: "सफरचंद",
  Banana: "केळी",
  Mango: "आंबा",
  Orange: "संत्रे",
  Grapes: "द्राक्षे",
  Watermelon: "कलिंगड",
  Strawberry: "स्ट्रॉबेरी",
  Pineapple: "अननस",
  Kiwi: "किवी",
  Pear: "नाशपती",
  Peach: "पीच",
  Cherry: "चेरी",
  Papaya: "पपई",
  Muskmelon: "खरबूज",
  Lemon: "लिंबू",
  Coconut: "नारळ",
  Pomegranate: "डाळिंब",
  Guava: "पेरू",
  Plum: "प्लम",
  Blueberry: "ब्लूबेरी",
  Avocado: "अॅव्होकॅडो",
  "Dragon Fruit": "ड्रॅगन फ्रूट",
  Fig: "अंजीर",
  Dates: "खजूर",
  Lychee: "लीची",
  Jackfruit: "फणस",
  "Custard Apple": "सीताफळ",
  Sapota: "चिकू",
  Tangerine: "मोसंबी",
  Raspberry: "रास्पबेरी",
  Blackberry: "ब्लॅकबेरी",
  "Passion Fruit": "पॅशन फ्रूट",
  Grapefruit: "ग्रेपफ्रूट",
  Apricot: "जर्दाळू",
  Nectarine: "नेक्टरीन",
  Cranberry: "क्रॅनबेरी",
  Persimmon: "पर्सिमन",
  "Star Fruit": "कमरख",
  Mulberry: "तुती",
  "Indian Gooseberry": "आवळा",

  Rice: "तांदूळ",
  Wheat: "गहू",
  Maize: "मका",
  Barley: "जव",
  Oats: "ओट्स",
  Millet: "बाजरी",
  Ragi: "नाचणी",
  Jowar: "ज्वारी",
  Bajra: "बाजरी",
  Quinoa: "क्विनोआ",
  "Brown Rice": "ब्राउन राईस",
  "Basmati Rice": "बासमती तांदूळ",
  "Red Rice": "लाल तांदूळ",
  "Black Rice": "काळा तांदूळ",
  "Broken Rice": "तुकडा तांदूळ",
  Sorghum: "ज्वारी",
  Buckwheat: "कुट्टू",
  Amaranth: "राजगिरा",
  "Foxtail Millet": "कांगणी",
  "Little Millet": "कुटकी",
  "Kodo Millet": "कोद्रा",
  "Barnyard Millet": "भगर",
  "Proso Millet": "वरी",
  "Pearl Millet": "बाजरी",
  "Finger Millet": "नाचणी",
  "Corn Flour": "मक्याचे पीठ",
  "Wheat Flour": "गव्हाचे पीठ",
  "Rice Flour": "तांदळाचे पीठ",
  Maida: "मैदा",
  Semolina: "रवा",
  Poha: "पोहे",
  Dalia: "दलिया",
  "Puffed Rice": "मुरमुरे",
  "Rice Bran": "तांदळाची कोंडा",
  "Wheat Bran": "गव्हाची कोंडा",
  Rye: "राई",
  Spelt: "स्पेल्ट",
  Triticale: "ट्रिटिकेल",
  Einkorn: "आइनकॉर्न",
  "Organic Grain": "सेंद्रिय धान्य",
},

hi: {
  Tomato: "टमाटर",
  Potato: "आलू",
  Onion: "प्याज़",
  Brinjal: "बैंगन",
  Garlic: "लहसुन",
  Ladyfinger: "भिंडी",
  Chilli: "मिर्च",
  "Cluster Beans": "ग्वार",
  Capsicum: "शिमला मिर्च",
  Carrot: "गाजर",
  Broccoli: "ब्रोकोली",
  Cauliflower: "फूलगोभी",
  Spinach: "पालक",
  Beet: "चुकंदर",
  Cucumber: "खीरा",
  Eggplant: "बैंगन",
  Lettuce: "लेट्यूस",
  Pumpkin: "कद्दू",
  "Bitter Gourd": "करेला",
  "Bottle Gourd": "लौकी",
  Coriander: "धनिया",
  Radish: "मूली",
  Cabbage: "पत्तागोभी",
  "Sweet Potato": "शकरकंद",
  "Ridge Gourd": "तुरई",
  Turnip: "शलजम",
  Celery: "अजवाइन",
  Corn: "मक्का",
  Zucchini: "ज़ुकीनी",
  "Snake Gourd": "चिचिंडा",
  "Green Beans": "हरी फलियाँ",
  Asparagus: "शतावरी",
  Mushroom: "मशरूम",
  Drumstick: "सहजन",
  "Curry Leaves": "करी पत्ता",
  "Colocasia Leaves": "अरबी के पत्ते",
  "Ivy Gourd": "कुंदरू",
  "Fenugreek Leaves": "मेथी",
  "Mint Leaves": "पुदीना",
  "Spring Onion": "हरा प्याज़",

  Apple: "सेब",
  Banana: "केला",
  Mango: "आम",
  Orange: "संतरा",
  Grapes: "अंगूर",
  Watermelon: "तरबूज",
  Strawberry: "स्ट्रॉबेरी",
  Pineapple: "अनानास",
  Kiwi: "कीवी",
  Pear: "नाशपाती",
  Peach: "आड़ू",
  Cherry: "चेरी",
  Papaya: "पपीता",
  Muskmelon: "खरबूजा",
  Lemon: "नींबू",
  Coconut: "नारियल",
  Pomegranate: "अनार",
  Guava: "अमरूद",
  Plum: "बेर",
  Blueberry: "ब्लूबेरी",
  Avocado: "एवोकाडो",
  "Dragon Fruit": "ड्रैगन फ्रूट",
  Fig: "अंजीर",
  Dates: "खजूर",
  Lychee: "लीची",
  Jackfruit: "कटहल",
  "Custard Apple": "सीताफल",
  Sapota: "चीकू",
  Tangerine: "कीनू",
  Raspberry: "रास्पबेरी",
  Blackberry: "ब्लैकबेरी",
  "Passion Fruit": "पैशन फ्रूट",
  Grapefruit: "ग्रेपफ्रूट",
  Apricot: "खुबानी",
  Nectarine: "नेक्टरीन",
  Cranberry: "क्रैनबेरी",
  Persimmon: "पर्सिमन",
  "Star Fruit": "कमरख",
  Mulberry: "शहतूत",
  "Indian Gooseberry": "आंवला",

  Rice: "चावल",
  Wheat: "गेहूं",
  Maize: "मक्का",
  Barley: "जौ",
  Oats: "ओट्स",
  Millet: "बाजरा",
  Ragi: "रागी",
  Jowar: "ज्वार",
  Bajra: "बाजरा",
  Quinoa: "क्विनोआ",
  "Brown Rice": "ब्राउन राइस",
  "Basmati Rice": "बासमती चावल",
  "Red Rice": "लाल चावल",
  "Black Rice": "काले चावल",
  "Broken Rice": "टूटे चावल",
  Sorghum: "ज्वार",
  Buckwheat: "कुट्टू",
  Amaranth: "राजगीरा",
  "Foxtail Millet": "कंगनी",
  "Little Millet": "कुटकी",
  "Kodo Millet": "कोदो",
  "Barnyard Millet": "सांवा",
  "Proso Millet": "चेना",
  "Pearl Millet": "बाजरा",
  "Finger Millet": "रागी",
  "Corn Flour": "मक्के का आटा",
  "Wheat Flour": "गेहूं का आटा",
  "Rice Flour": "चावल का आटा",
  Maida: "मैदा",
  Semolina: "सूजी",
  Poha: "पोहा",
  Dalia: "दलिया",
  "Puffed Rice": "मुरमुरा",
  "Rice Bran": "चावल की भूसी",
  "Wheat Bran": "गेहूं की भूसी",
  Rye: "राई",
  Spelt: "स्पेल्ट",
  Triticale: "ट्रिटिकेल",
  Einkorn: "आइनकॉर्न",
  "Organic Grain": "जैविक अनाज",
},

};

const getProductName = (name) => {
return productTranslations[language]?.[name] || name;
};

const filteredProducts = products.filter((item) =>
getProductName(item.name)
.toLowerCase()
.includes(search.toLowerCase())
);

const categoryTitle =
category === "Fruits"
? t.fruitsTitle
: category === "Grains"
? t.grainsTitle
: category === "Organic"
? t.organicTitle
: category === "Seeds"
? t.seedsTitle
: category === "Dairy"
? t.dairyTitle
: t.vegetablesTitle;

const categoryDescription =
category === "Fruits"
? t.fruitsDesc
: category === "Grains"
? t.grainsDesc
: category === "Organic"
? t.organicDesc
: category === "Seeds"
? t.seedsDesc
: category === "Dairy"
? t.dairyDesc
: t.vegetablesDesc;

return (
<div className="products-page">

  <div className="products-header">

    <div className="header-left">

      <h1>{categoryTitle}</h1>

      <p>{categoryDescription}</p>

    </div>

    <div className="header-right">

      <div className="search-box">

        <input
          type="text"
          placeholder={`${t.search}...`}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <span>⌕</span>

      </div>

      <div className="items-count">

        {category === "Fruits"
          ? "🍎"
          : category === "Grains"
          ? "🌾"
          : category === "Organic"
          ? "🌿"
          : category === "Seeds"
          ? "🌱"
          : category === "Dairy"
          ? "🥛"
          : "🌿"}{" "}

        {products.length}+ {t.items}

      </div>

    </div>

  </div>

  <div className="product-container">

    {filteredProducts.map((item, index) => (

      <div className="product-card" key={index}>

        <div className="image-box">

          <img
            src={item.image}
            alt={getProductName(item.name)}
          />

          <button className="cart-btn">
            🛒
          </button>

        </div>

        <h3>{getProductName(item.name)}</h3>

        <p className="price">
          ₹{item.price}
        </p>

        <p
          className={
            item.available
              ? "stock green"
              : "stock red"
          }
        >

          <span>●</span>{" "}

          {item.available
            ? t.inStock
            : t.outOfStock}

        </p>

      </div>

    ))}

  </div>

</div>

);
}

export default ProductsPage;