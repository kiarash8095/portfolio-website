export const profile = {
  name: 'کیارش افروغ',
  title: 'توسعه‌دهنده ارشد فرانت‌اند',
  location: 'همدان، ایران',
  email: 'kiarashafaf@gmail.com',
  github: 'https://github.com/kiarash8095',
  linkedin: 'https://linkedin.com/kiarash-afroogh',
  resumeUrl: '/kiarash_afroogh(CV).pdf',
  avatar: '/my_avatar.png',
  typewriterTexts: [
    'توسعه‌دهنده فرانت‌اند',
    'طراح رابط کاربری مدرن',
    'متخصص React و JavaScript',
    'علاقه مند و کنکجاو ',
  ],
  bio: 'بیش از هفت سال است که رابط‌های کاربری می‌سازم؛ از لندینگ‌پیج‌های ساده تا داشبوردهای پیچیده. معماری تمیز، سرعت بالا و تجربه‌ای روان برای کاربر، اولویت‌های اصلی کار من هستند.',
};

export const navItems = [
  { id: 'hero', label: 'خانه' },
  { id: 'skills', label: 'مهارت‌ها' },
  { id: 'experience', label: 'سوابق' },
  { id: 'projects', label: 'پروژه‌ها' },
  { id: 'contact', label: 'تماس' },
];

export const skillTags = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Tailwind CSS',
  'Vite',
  'Git',
  'Figma',
  'REST API',
  'GraphQL',
  'PWA',
  'تست نویسی',
];

export const skillBars = [
  { name: 'توسعه فرانت‌اند', level: 92 },
  { name: 'طراحی واکنش‌گرا', level: 95 },
  { name: 'جاوااسکریپت و تایپ‌اسکریپت', level: 88 },
  { name: 'بهینه‌سازی عملکرد', level: 85 },
  { name: 'دسترسی‌پذیری وب', level: 80 },
  { name: 'کار تیمی و چابک', level: 90 },
];

// export const experiences = [
//   {
//     period: '۱۴۰۲ — اکنون',
//     role: 'توسعه‌دهنده ارشد فرانت‌اند',
//     company: 'شرکت فناوری نوین',
//     description:
//       'هدایت تیم فرانت‌اند در یک پلتفرم SaaS، طراحی سیستم طراحی یکپارچه و کاهش چهل درصد زمان بارگذاری صفحات.',
//     tags: ['React', 'TypeScript', 'Tailwind'],
//   },
//   {
//     period: '۱۳۹۹ — ۱۴۰۲',
//     role: 'توسعه‌دهنده فرانت‌اند',
//     company: 'استارتاپ دیجیتال',
//     description:
//       'ساخت داشبورد مدیریتی، اتصال به APIهای بک‌اند، پیاده‌سازی PWA و همکاری نزدیک با تیم طراحی برای بهبود تجربه کاربری.',
//     tags: ['Vue.js', 'Pinia', 'Vite'],
//   },
//   {
//     period: '۱۳۹۷ — ۱۳۹۹',
//     role: 'توسعه‌دهنده وب',
//     company: 'آژانس دیجیتال مارکتینگ',
//     description:
//       'طراحی و توسعه قالب‌های اختصاصی، لندینگ‌پیج‌های بهینه برای موتورهای جستجو و پشتیبانی فنی پروژه‌های مشتریان.',
//     tags: ['WordPress', 'jQuery', 'SCSS'],
//   },
// ];

const svgFont = 'Vazirmatn, Tahoma, sans-serif';

function projectImage(title, color1, color2) {
  return (
    'data:image/svg+xml,' +
    encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:${color1}"/><stop offset="100%" style="stop-color:${color2}"/></linearGradient></defs><rect fill="url(#g)" width="400" height="240"/><text x="200" y="125" text-anchor="middle" fill="white" font-family="${svgFont}" font-size="20">${title}</text></svg>`)
  );
}

export const projects = [
  {
    title: 'سامانه مدیریت وظایف',
    description: 'ابزاری برای مدیریت پروژه با قابلیت کشیدن و رها کردن کارت‌ها، همگام‌سازی لحظه‌ای و کار آفلاین.',
    image: projectImage('مدیریت وظایف', '#444ce7', '#0ea5e9'),
    tags: ['React', 'TypeScript', 'IndexedDB'],
    link: '#',
  },
  {
    title: 'فروشگاه اینترنتی',
    description: 'فروشگاه آنلاین با سبد خرید، درگاه پرداخت و پنل مدیریت کامل برای فروشندگان.',
    image: projectImage('فروشگاه آنلاین', '#7c3aed', '#db2777'),
    tags: ['Next.js', 'Stripe', 'Prisma'],
    link: '#',
  },
  {
    title: 'داشبورد گزارش‌گیری',
    description: 'نمایش آمار و نمودارهای زنده با فیلترهای پیشرفته برای تحلیل داده‌های کسب‌وکار.',
    image: projectImage('داشبورد تحلیلی', '#0284c7', '#059669'),
    tags: ['Vue 3', 'D3.js', 'WebSocket'],
    link: '#',
  },
  {
    title: 'رزومه آنلاین',
    description: 'پورتفولیوی شخصی تعاملی با انیمیشن‌های روان، تم تاریک و روشن و طراحی واکنش‌گرا.',
    image: projectImage('رزومه آنلاین', '#d97706', '#dc2626'),
    tags: ['Vite', 'Tailwind', 'Vanilla JS'],
    link: '#',
  },
];
