export const weddingDate = "2027-08-28T14:00:00+03:00";

export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Київська область, с. Веселе, вул. Лісна, 12",
)}`;

export const phoneDisplay = "+380 (97) 123-45-67";
export const phoneHref = "tel:+380971234567";
export const coordinatorHandle = "@maryna_coordination";

export const nav = [
  { href: "#about", label: "Про нас" },
  { href: "#location", label: "Локація & Таймінг" },
  { href: "#dress", label: "Dress Code" },
  { href: "#wishlist", label: "Вішлист" },
  { href: "#countdown", label: "Відлік" },
  { href: "#rsvp", label: "Анкета" },
  { href: "#closing", label: "Контакти" },
];

export const schedule = [
  {
    time: "14:00",
    icon: "glasses",
    text: "Збір гостей, ігристе та легкі закуски біля річки",
  },
  { time: "15:00", icon: "rings", text: "Церемонія біля води" },
  {
    time: "15:30",
    icon: "camera",
    text: "Спільна фотосесія: зафіксуємо цей день разом",
  },
  { time: "16:30", icon: "plate", text: "Святкова вечеря під соснами" },
  {
    time: "21:00",
    icon: "cake",
    text: "Солодкий момент: розрізання весільного торта",
  },
  { time: "22:30", icon: "spark", text: "Завершення нашого особливого свята" },
];

export const palette = [
  { name: "Бордовий", hex: "#6d2438" },
  { name: "Помаранчевий", hex: "#d4784a" },
  { name: "Оливковий", hex: "#6f7544" },
  { name: "Теплий бежевий", hex: "#f3e6cf" },
  { name: "Золото", hex: "#c6a15a" },
];

export const wishes = [
  {
    icon: "home",
    title: "Подарунки для затишку",
    line: "Книга, декор для дому, теплий текстиль, кімнатні рослини",
    items: ["Книга", "Декор для дому", "Теплий текстиль", "Кімнатні рослини"],
  },
  {
    icon: "photo",
    title: "Враження на пам'ять",
    line: "Подорожі, сертифікати на майстер-класи, спільний відпочинок",
    items: ["Подорожі", "Сертифікати на майстер-класи", "Спільний відпочинок"],
  },
  {
    icon: "gift",
    title: "Особливі дрібнички",
    line: "Платівки для програвача, настільні ігри, улюблена література",
    items: ["Платівки для програвача", "Настільні ігри", "Улюблена література"],
  },
];

export const drinkOptions = [
  "Ігристе",
  "Червоне вино",
  "Біле вино",
  "Міцні напої",
  "Безалкогольні",
];

export const attendanceOptions = ["З радістю прийду", "На жаль, не можу"];

export const transferOptions = [
  "Так, потрібен трансфер",
  "Ні, доїду самостійно",
];
