const productsdb = {
    tea: [
        {
            id: 1,
            title: 'Кокосовая матча',
            img: './src/assets/image/tea1.jpg',
            price: 390,
            additional: {
                вес: '100 г',
                дата: '14.08.2023',
                страна: 'Япония',
            },
        },
        {
            id: 2,
            title: 'Зеленый индонезийский чай',
            img: './src/assets/image/tea2.jpg',
            price: 340,
            additional: {
                вес: '100 г',
                дата: '12.08.2023',
                страна: 'Индонезия',
            },
        },
        {
            id: 3,
            title: 'Черный чай из Эфиопии',
            img: './src/assets/image/tea3.jpg',
            price: 380,
            additional: {
                вес: '100 г',
                дата: '10.07.2023',
                страна: 'Эфиопия',
            },
        },
        {
            id: 4,
            title: 'Черный чай из Калифорнии',
            img: '/src/assets/image/tea4.jpg',
            price: 360,
            additional: {
                вес: '100 г',
                дата: '15.07.2023',
                страна: 'США',
            },
        },
        {
            id: 5,
            title: 'Органическая веганская матча',
            img: '/src/assets/image/tea5.jpg',
            price: 400,
            additional: {
                вес: '100 г',
                дата: '18.09.2023',
                страна: 'Япония',
            },
        },
        {
            id: 6,
            title: 'Чай черный Лакандона',
            img: '/src/assets/image/tea6.jpg',
            price: 390,
            additional: {
                вес: '100 г',
                дата: '20.08.2023',
                страна: 'Мексика',
            },
        },
    ],
    coffee: [
        {
            id: 7,
            title: 'Chamerlain Coffee Artwork by Alina Shvyrlova',
            img: '/src/assets/image/coffee1.jpg',
            price: 450,
            additional: {
                вес: '200 г',
                дата: '12.12.2023',
                'дата обжарки': '15.01.2024',
                страна: 'Кения',
            },
        },
        {
            id: 8,
            title: 'Гватемала Эль Морито',
            img: '/src/assets/image/coffee2.jpg',
            price: 480,
            additional: {
                вес: '200 г',
                дата: '15.03.2024',
                'дата обжарки': '18.04.2024',
                страна: 'Гватемала',
            },
        },
        {
            id: 9,
            title: 'MARU Colombia Palestina',
            img: '/src/assets/image/coffee3.jpg',
            price: 470,
            additional: {
                вес: '200 г',
                дата: '30.11.2023',
                'дата обжарки': '20.12.2023',
                страна: 'Колумбия',
            },
        },
        {
            id: 10,
            title: 'Эфиопия Sidamo',
            img: '/src/assets/image/coffee4.jpg',
            price: 460,
            additional: {
                вес: '200 г',
                дата: '10.12.2023',
                'дата обжарки': '15.01.2024',
                страна: 'Эфиопия',
            },
        },
        {
            id: 11,
            title: 'Kenya Uteuzi Jimbo',
            img: '/src/assets/image/coffee5.jpg',
            price: 490,
            additional: {
                вес: '200 г',
                дата: '20.12.2023',
                'дата обжарки': '25.01.2024',
                страна: 'Кения',
            },
        },
        {
            id: 12,
            title: 'Chamerlain Coffee Artwork by Javi Aznarez',
            img: '/src/assets/image/coffee6.jpg',
            price: 450,
            additional: {
                вес: '200 г',
                дата: '12.12.2023',
                'дата обжарки': '15.01.2024',
                страна: 'Кения',
            },
        },
    ],
    teapots: [
        {
            id: 13,
            title: 'Милена',
            img: '/src/assets/image/teapot1.jpg',
            price: 2200,
            additional: {
                материал: 'Керамика',
                объем: '1 литр',
                производитель: 'Германия',
            },
        },
        {
            id: 14,
            title: 'Ирис',
            img: '/src/assets/image/teapot2.jpg',
            price: 1300,
            additional: {
                материал: 'Фарфор',
                объем: '750 мл',
                производитель: 'Китай',
            },
        },
        {
            id: 15,
            title: 'Аврора',
            img: '/src/assets/image/teapot3.jpg',
            price: 1250,
            additional: {
                материал: 'Стекло',
                объем: '500 мл',
                производитель: 'Италия',
            },
        },
        {
            id: 16,
            title: 'Баунти',
            img: '/src/assets/image/teapot4.jpg',
            price: 2400,
            additional: {
                материал: 'Нержавеющая сталь',
                объем: '1.5 литра',
                производитель: 'США',
            },
        },
        {
            id: 17,
            title: 'Сахара',
            img: '/src/assets/image/teapot5.jpg',
            price: 1350,
            additional: {
                материал: 'Керамика',
                объем: '1 литр',
                производитель: 'Марокко',
            },
        },
        {
            id: 18,
            title: 'Брауни',
            img: '/src/assets/image/teapot6.jpg',
            price: 2500,
            additional: {
                материал: 'Керамика',
                объем: '1 литр',
                производитель: 'Германия',
            },
        },
    ],
    cezves: [
        {
            id: 19,
            title: 'Бургунди',
            img: '/src/assets/image/cezve1.jpg',
            price: 800,
            additional: {
                материал: 'Медь',
                объем: '300 мл',
                производитель: 'Турция',
            },
        },
        {
            id: 20,
            title: 'Манифест',
            img: '/src/assets/image/cezve2.jpg',
            price: 850,
            additional: {
                материал: 'Медь',
                объем: '350 мл',
                производитель: 'Россия',
            },
        },
        {
            id: 21,
            title: 'Голди',
            img: '/src/assets/image/cezve3.jpg',
            price: 900,
            additional: {
                материал: 'Медь',
                объем: '400 мл',
                производитель: 'Греция',
            },
        },
        {
            id: 22,
            title: 'Мауи',
            img: '/src/assets/image/cezve4.jpg',
            price: 750,
            additional: {
                материал: 'Медь',
                объем: '250 мл',
                производитель: 'Индия',
            },
        },
        {
            id: 23,
            title: 'Сури',
            img: '/src/assets/image/cezve5.jpg',
            price: 950,
            additional: {
                материал: 'Медь',
                объем: '500 мл',
                производитель: 'Иран',
            },
        },
        {
            id: 24,
            title: 'Таджмахал',
            img: '/src/assets/image/cezve6.jpg',
            price: 1700,
            additional: {
                материал: 'Медь',
                объем: '600 мл',
                производитель: 'Турция',
            },
        },
    ],
    other: [
        {
            id: 25,
            title: 'Капучино ложечки',
            img: '/src/assets/image/other1.jpg',
            price: 450,
            additional: {
                материал: 'Нержавеющая сталь',
                длина: '12 см',
                производитель: 'Италия',
            },
        },
        {
            id: 26,
            title: 'Ложка для чая',
            img: '/src/assets/image/other2.jpg',
            price: 350,
            additional: {
                материал: 'Серебро',
                длина: '15 см',
                производитель: 'Франция',
            },
        },
        {
            id: 27,
            title: 'Кофейный набор (Подставка + Чашка + Ложка)',
            img: '/src/assets/image/other3.jpg',
            price: 950,
            additional: {
                материал: 'Керамика и нержавеющая сталь',
                производитель: 'Китай',
                включает: 'Подставка, чашка, ложка',
            },
        },
    ],
}


export default productsdb
