
import { Dish, Testimonial, DailyMenu } from './types';

export const ASSETS = {
  HERO_BG: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTKHRYeuVMCsy3pd7DzB-JBdZQ69rjLzmxdEccLoeaJbgGJnBPv9QSc5ClkkZUmUdTJqqd9k2WUH2PUWN_k3cZRDed4WUuejeDnnT24VIs9jqWwF4IBrKOyjx6wpMSqGb_cuKZNCzyswUu4G2H6oMrdTyrSm4WL3yGJJ5k8RXlUu8yZUeFl4n6o2z-_t7WNbfHxV-qjDmGaFHi9sv6Nyo93J92yTrQStQvCrXFjHd7lJwzoUu1AT_5iLYICmRjutTJx6wkN21xIROh',
  LOGO_PIG: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOslEJhVP3zpOWC01mUVDUUQLlNZsntEaP0X6p24ZOxRWp6NO0sWB6jF0GxXkBG9KVdUgygBuMGmAui970TC5k3Owa6RnuTVgm5jvYCJ1gxuyNL3tGKFQS2o2Krn4wBSdSlrYgMw0H-ItOZWKoAVyvSmDLsdeY40FSaiZ_IB8FE6DYfMqWxMHbwCOgoPwouCODAb_0WeV2lm1y48b9QubxQlxX88ZDYYZur2HHp3UzON9qPMMoXKxa24eo0UXXCe9D15hEw9LbE0sQ',
  HISTORY_1: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAe_GKygddL1ynd4GfgI2Dnr8vART9NNk6PrJxM2jsZ-3ZwBaFgCVSx2i8Kx9o9qGDLKS1GqH1atpwO6L6s-1qIqe_EXFwLy09itHxKqg5_-vCYDRqBfeTvtQbQtovu3A05JpuXFxtn6pzun25214SLXDy-pRbAH4GJ_19NrNhUlXhNZ2P0YkPmdruhRMc0i1xkJaSjKicoin9-xtwcw0eTtWsvs1IuXZbnvqMGjCj8qUpylQruV2vjNTkANKXaN4YEhRYAAQFV01J9',
  HISTORY_2: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADujfWrtFhbZrT19IfHa68RQs8PRrx7qDD5fI9Mimdv_KuVtVOSz4n0d1xXjMaeRclQpm01ND9Tnqn8VCL32EIHwELMW6IrqTybBMZuCb39o_qeISSTmG3mqAQZYIwI7JIaOZiB_N03bkWIXDaF9BTrWvrQPRwrLkAdJX7yL3vtycv9V9LwMW5ogfFW7VcOLvVUNn-5PWB6YUu3bK2GlJ9qjKaeG5WXCtS8VqcSwe5c8Uq3exwhqUjxt9yBkU2xbsr5epwt9FQjmvU',
  HISTORY_3: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZk_HXue69rvCPQwfCc11-bmp2qytJrguidE_G9qbBg6poDNVdW8M8JNfT9LkyMbRni4AXonbnOgtBU9PqfTc2SJ8foSc5kLhABI5kT2aIki6Kwof-GysB7mCozUnUuxrxrt9oQFkK7wgvJ9i7R9DUwv_dDQfEPQNjvuXcqQnWV8c0h2Smq6PJADXYvU4YSAAq-_rLeCHYtUTfOf5NzfHGyze7EIW5-NUn7XyAp1NGa5HUisTQRgZaKObFXxz7ivdBAC1klv4PQyBP',
  HISTORY_CHEF: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD8q8Gxf1eZIpeWAIewHnCRhYTLbSNwytJt75-KmSa-6CBiaGr78ECO1XuCbb6aV2FtPp5iO82fI2y4YZfPyCczZDxbbJ81dq742mx1KkxkbahMhD30_X0GlbsG0D1O8KijxSM7VFUypqWSjzzijpGOeHDYPgaQvs0l6WXJVFPpwzMAIzUdYvHSYgZaZ5KgRw96sKHkyTRYV7G0Cc1TU5Gq_Phf5k4k3sw0lesR8EuHNZbIssU55qd0XjeK0G_oNBw4rfDWLycaH-Y-',
  MAP: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_armjUPNbz5-Gj_EW7SuMTiVzamVeZrkqibyH4eiXjXNo3P20NdDMRNSRG_eAT5NAPyLXDRqztiqnwEIeQXssOzUbg_HlUAn5JEOuuaWUgthPW3fl0QHVP1PWguryGjsnCpNm79ahGZ9E9KWM1YKqf16voKSjm_57Yama2jaoTwnoxHeZDT0Z4oVIdQ0w0K1PyXSoA1OrL8o2-jnzPKD1ZeuXWFwAnkF4O_Kupt0ns9ycHPn4C0hDAivnTr6NsMiZwL3j0fAM8D5n',
  DISH_BRAVAS: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3JFYO6z5UFtSqh2Yifod9C8PEs8iumvqA4qBbGcn2QMDdLHcLm6tsOyDtBXGbtxzmJBetOm4gjpjIhgpTGA31MD6JONwd5zJVk3qnRQNywwMg5QT_B3PctT4MqDN9Ew0YwBJzb08OgdAJTwlm9P9Vj2wFDmjApkVKSt18-ChbUqLfAedL7y-4R4tGIQ4BmKdD8PaitiK-vEMBZz_MXY2cz94Cle8cQ7kKgDF5bwUJ_Q5QAmL34v-eSDc5shhaLBZkLTswVujRt5fm',
  DISH_PAELLA: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlwGeIGZlrfTzyOFqzu8mGyUeMW5JXy16t97RCCuKInr0wubTEfGgdCK8UEf-AXb_bgicRTwRgaKDyFzoH7HDurTlOAI7LjNrZVpM4Q2RjVOWccbX15q-G_HbqZK6EsdDj3A87qxifvhEd7MDlHRdv8Q2Xsv7sIeB2viDNeSXQsG56Xwoj9DvJ1jNgVSjCupPMLJfnEAFZPtWuXAupOZ-r7_GMufCZ8TaVoc95wRC85uColoBkKhw50xCsRvbngMTsG2k1BXX55Zfp',
  DISH_JAMON: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAD_-oFTYbPMLrn9xtqyQOMj-52vh9Q2MJLg9cslBhLIgkOtNGkXksuZVXDKtWUCErser6r1OIdiqbn7ksYSKw7QQAatE9t6Rep5KNNWI82r12QFVVRITyQtpEo_uwlJyLp9fYW1VY1q1Dy57BvoqQ0Zo1Q8HJEVOV5UWExzRreGznU9pInpEuHCulsRHjBk0iFNdeh03JRqpF6N45Y8JyMZe7bbmI6abTlbniVyiEDjzYTo0LvpEXP8VGfXv7snZL5TC4m5g197Zg9',
};

export const FEATURED_DISHES: Dish[] = [
  {
    id: '1',
    name: 'Patatas Bravas',
    description: 'Nuestra salsa secreta picante con patatas de la tierra.',
    price: '7.50€',
    image: ASSETS.DISH_BRAVAS,
    tag: 'Popular'
  },
  {
    id: '2',
    name: 'Paella de Marisco',
    description: 'Arroz bomba con producto fresco de la lonja.',
    price: '18.00€',
    image: ASSETS.DISH_PAELLA,
    tag: 'Especialidad'
  },
  {
    id: '3',
    name: 'Jamón Ibérico',
    description: 'De bellota, cortado a cuchillo por maestros.',
    price: '24.00€',
    image: ASSETS.DISH_JAMON,
    tag: 'Premium'
  }
];

export const DAILY_MENU: DailyMenu = {
  date: 'Hoy',
  primeros: [
    { name: 'Salmorejo cordobés con jamón y huevo' },
    { name: 'Ensalada de ventresca y pimientos asados' },
    { name: 'Garbanzos con espinacas y bacalao' }
  ],
  segundos: [
    { name: 'Bacalao al pil-pil con patatas panadera' },
    { name: 'Secreto ibérico a la brasa con mojo verde' },
    { name: 'Carrillada al vino tinto con puré trufado' }
  ],
  price: '14.50€',
  includes: 'Bebida, Pan y Postre incluidos'
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Juan Pérez',
    role: 'Local Guide',
    initials: 'JP',
    text: '"El mejor pulpo a la gallega que he probado fuera de Galicia. El ambiente es auténtico y el trato de Paco te hace sentir como en casa."',
    rating: 5
  },
  {
    id: '2',
    name: 'Ana Martínez',
    role: 'Food Lover',
    initials: 'AM',
    text: '"Un sitio imprescindible. Las croquetas son obligatorias y la selección de vinos es espectacular para el precio que tienen."',
    rating: 5
  },
  {
    id: '3',
    name: 'Roberto García',
    role: 'Cliente Habitual',
    initials: 'RG',
    text: '"Tradición pura. Sin pretensiones, solo buena comida y buen servicio. Siempre volvemos por su tortilla de patatas."',
    rating: 5
  }
];
