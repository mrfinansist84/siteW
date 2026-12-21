export const weddingDate = "2027-08-28T14:00:00+03:00";

export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Київська область, с. Веселе, вул. Лісна, 12",
)}`;

export const phoneDisplay = "+380 (97) 123-45-67";
export const phoneHref = "tel:+380971234567";
export const coordinatorHandle = "@maryna_coordination";
export const placeName = "Садиба Любимівка";
export const placeNote = "Дніпропетровська обл., мальовничий берег річки";

export const nav = [
  { href: "#about", label: "Запрошення", wide: "Головна" },
  { href: "#location", label: "Локація", wide: "Локація" },
  { href: "#timing", label: "Таймінг", wide: "Таймінг" },
  { href: "#dress", label: "Дрес-код", wide: "Дрес-код" },
  { href: "#wishlist", label: "Вішлист", wide: "Вішлист" },
  { href: "#countdown", label: "Зворотний відлік", wide: "Зворотний відлік" },
  { href: "#rsvp", label: "Анкета", wide: "Анкета" },
];

export const lightSections = new Set(["#about", "#wishlist"]);

export const schedule = [
  {
    time: "14:00",
    icon: "01-timeline-toast",
    text: "Збір гостей, ігристе та легкі закуски біля річки",
  },
  { time: "15:00", icon: "02-timeline-rings", text: "Церемонія біля води" },
  {
    time: "15:30",
    icon: "03-timeline-camera",
    text: "Спільна фотосесія: зафіксуємо цей день разом",
  },
  { time: "16:30", icon: "04-timeline-dinner", text: "Святкова вечеря під соснами" },
  {
    time: "21:00",
    icon: "05-timeline-cake",
    text: "Солодкий момент: розрізання весільного торта",
  },
  { time: "22:30", icon: "06-timeline-sparkle", text: "Завершення нашого особливого свята" },
];

export const palette = [
  { name: "Бордовий", file: "swatch-0.png" },
  { name: "Помаранчевий", file: "swatch-1.png" },
  { name: "Оливковий", file: "swatch-2.png" },
  { name: "Теплий бежевий", file: "swatch-3.png" },
  { name: "Золото", file: "swatch-4.png" },
];

export const wishes = [
  {
    title: "Подарунки для затишку",
    items: ["Книга", "Декор для дому", "Теплий текстиль", "Кімнатні рослини"],
  },
  {
    title: "Враження на пам’ять",
    items: ["Подорожі", "Сертифікати на майстер-класи", "Спільний відпочинок"],
  },
  {
    title: "Особливі дрібнички",
    items: ["Платівки для програвача", "Настільні ігри", "Улюблена література"],
  },
];

export const drinkOptions = [
  "Ігристе",
  "Біле вино",
  "Безалкогольні",
  "Червоне вино",
  "Міцні напої",
];

export const attendanceOptions = ["З радістю прийду", "На жаль, не можу"];

export const transferOptions = ["Так, потрібен трансфер", "Ні, доїду самостійно"];
