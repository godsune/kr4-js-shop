const products = [
  {
    id: 1,
    title: 'Ноутбук ASUS VivoBook 15',
    category: 'laptops',
    price: 54990,
    oldPrice: 59990,
    image: 'images/laptop-1.jpg',
    description: '15.6" экран, 8 ГБ ОЗУ, 512 ГБ SSD. Идеален для учебы и офисной работы.',
    specs: { 'Экран': '15.6"', 'ОЗУ': '8 ГБ', 'SSD': '512 ГБ', 'Процессор': 'Intel Core i5' }
  },
  {
    id: 2,
    title: 'Ноутбук Lenovo IdeaPad 3',
    category: 'laptops',
    price: 49990,
    oldPrice: null,
    image: 'images/laptop-2.jpg',
    description: '15.6" FullHD, Ryzen 5, 16 ГБ ОЗУ. Отличная производительность для повседневных задач.',
    specs: { 'Экран': '15.6"', 'ОЗУ': '16 ГБ', 'SSD': '512 ГБ', 'Процессор': 'AMD Ryzen 5' }
  },
  {
    id: 3,
    title: 'Игровой ноутбук Acer Nitro 5',
    category: 'gaming',
    price: 79990,
    oldPrice: null,
    image: 'images/laptop-3.jpg',
    description: '15.6" 144Гц, RTX 3050, Intel Core i5. Для игр и тяжелых программ.',
    specs: { 'Экран': '15.6" 144Гц', 'ОЗУ': '16 ГБ', 'Видеокарта': 'RTX 3050', 'Процессор': 'Intel Core i5' }
  },
  {
    id: 4,
    title: 'Мышь Logitech M100',
    category: 'mice',
    price: 799,
    oldPrice: null,
    image: 'images/mouse-1.jpg',
    description: 'Проводная оптическая мышь для повседневной работы. Симметричная форма.',
    specs: { 'Подключение': 'USB-A', 'Сенсор': '1000 dpi', 'Кнопки': '3' }
  },
  {
    id: 5,
    title: 'Клавиатура Logitech K120',
    category: 'keyboards',
    price: 1490,
    oldPrice: null,
    image: 'images/keyboard-1.jpg',
    description: 'Полноразмерная проводная клавиатура с цифровым блоком.',
    specs: { 'Подключение': 'USB-A', 'Формат': 'Полноразмерная', 'Кабель': '1.5 м' }
  }
];