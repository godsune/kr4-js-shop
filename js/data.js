const products = [
  {
    id: "asus-vivobook",
    title: "Ноутбук ASUS VivoBook 15",
    category: "laptops",
    categoryName: "Ноутбуки",
    price: 54990,
    oldPrice: 59990,
    isAvailable: true,
    description: "15.6\" экран, 8 ГБ ОЗУ, 512 ГБ SSD. Идеален для учебы и офисной работы.",
    specs: { "Экран": "15.6\"", "ОЗУ": "8 ГБ", "Накопитель": "512 ГБ SSD", "Процессор": "Intel Core i5" }
  },
  {
    id: "lenovo-ideapad",
    title: "Ноутбук Lenovo IdeaPad 3",
    category: "laptops",
    categoryName: "Ноутбуки",
    price: 49990,
    oldPrice: null,
    isAvailable: true,
    description: "15.6\" FullHD, Ryzen 5, 16 ГБ ОЗУ. Отличная производительность для повседневных задач.",
    specs: { "Экран": "15.6\" FullHD", "ОЗУ": "16 ГБ", "Накопитель": "512 ГБ SSD", "Процессор": "AMD Ryzen 5" }
  },
  {
    id: "acer-nitro",
    title: "Игровой ноутбук Acer Nitro 5",
    category: "gaming",
    categoryName: "Игровые",
    price: 79990,
    oldPrice: null,
    isAvailable: true,
    description: "15.6\" 144Гц, RTX 3050, Intel Core i5. Для игр и тяжелых программ.",
    specs: { "Экран": "15.6\" 144Гц", "ОЗУ": "16 ГБ", "Видеокарта": "RTX 3050", "Процессор": "Intel Core i5" }
  },
  {
    id: "logitech-m100",
    title: "Мышь Logitech M100",
    category: "accessories",
    categoryName: "Аксессуары",
    price: 799,
    oldPrice: null,
    isAvailable: true,
    description: "Проводная оптическая мышь для повседневной работы. Симметричная форма.",
    specs: { "Подключение": "USB-A", "Сенсор": "1000 dpi", "Вес": "90 г" }
  },
  {
    id: "logitech-k120",
    title: "Клавиатура Logitech K120",
    category: "accessories",
    categoryName: "Аксессуары",
    price: 1490,
    oldPrice: null,
    isAvailable: false,
    description: "Полноразмерная проводная клавиатура с цифровым блоком.",
    specs: { "Подключение": "USB-A", "Формат": "Полноразмерная", "Вес": "550 г" }
  }
];

const categories = [
  { id: "all", name: "Все товары" },
  { id: "laptops", name: "Ноутбуки" },
  { id: "gaming", name: "Игровые" },
  { id: "accessories", name: "Аксессуары" }
];