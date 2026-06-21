import { useState } from 'react';

/* ─── Icons ──────────────────────────────────────────────────── */
const ServerIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
  </svg>
);
const CreditCardIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
  </svg>
);
const VideoIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.069A1 1 0 0121 8.845v6.31a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
);
const CheckIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
  </svg>
);
const XIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
  </svg>
);
const LinkIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);
const StarIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);
const DocIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

/* ─── Data ────────────────────────────────────────────────────── */
const VPS_PLANS = [
  {
    provider: 'Hetzner Cloud',
    flag: '🇩🇪',
    plans: [
      { name: 'CX22', cpu: '2 vCPU', ram: '4 GB', storage: '40 GB SSD', price: '~$4' },
      { name: 'CX32', cpu: '4 vCPU', ram: '8 GB', storage: '80 GB SSD', price: '~$9' },
      { name: 'CX42', cpu: '8 vCPU', ram: '16 GB', storage: '160 GB SSD', price: '~$19' },
    ],
    pros: ['أرخص سعر مع جودة عالية', 'مراكز بيانات في أوروبا والولايات المتحدة', 'Firewall مدمج', 'نسخ احتياطية تلقائية'],
    cons: ['لا يوجد مركز في الشرق الأوسط', 'دعم فني بطيء أحياناً'],
    recommended: true,
    badge: 'الأفضل قيمة',
    color: 'indigo',
    url: 'https://www.hetzner.com/cloud',
    tagline: 'الخيار الأول للمشروع',
  },
  {
    provider: 'Contabo',
    flag: '🇩🇪',
    plans: [
      { name: 'VPS S', cpu: '4 vCPU', ram: '8 GB', storage: '100 GB SSD', price: '~$7' },
      { name: 'VPS M', cpu: '6 vCPU', ram: '16 GB', storage: '200 GB SSD', price: '~$12' },
    ],
    pros: ['موارد ضخمة بسعر منخفض جداً', 'مراكز في أوروبا وآسيا وأمريكا'],
    cons: ['جودة شبكة أقل من Hetzner', 'دعم فني أبطأ'],
    recommended: false,
    badge: 'الأرخص موارداً',
    color: 'slate',
    url: 'https://contabo.com/en/vps',
    tagline: 'لميزانية محدودة جداً',
  },
  {
    provider: 'DigitalOcean',
    flag: '🇺🇸',
    plans: [
      { name: 'Basic', cpu: '2 vCPU', ram: '4 GB', storage: '80 GB SSD', price: '$24' },
      { name: 'General', cpu: '4 vCPU', ram: '8 GB', storage: '160 GB SSD', price: '$48' },
    ],
    pros: ['واجهة مستخدم ممتازة', 'Managed Database متاح', 'مراكز بيانات عالمية'],
    cons: ['أغلى من Hetzner وContabo'],
    recommended: false,
    badge: 'الأسهل استخداماً',
    color: 'blue',
    url: 'https://www.digitalocean.com/pricing',
    tagline: 'مثالي لمرحلة النمو',
  },
  {
    provider: 'Hostinger VPS',
    flag: '🇱🇹',
    plans: [
      { name: 'VPS 2', cpu: '2 vCPU', ram: '8 GB', storage: '100 GB SSD', price: '$8' },
    ],
    pros: ['سعر تنافسي', 'لوحة تحكم سهلة', 'دعم فني 24/7'],
    cons: ['أداء شبكة متوسط'],
    recommended: false,
    badge: 'للمبتدئين',
    color: 'violet',
    url: 'https://www.hostinger.com/vps-hosting',
    tagline: 'الأسهل للإعداد',
  },
];

const PAYMENT_GATEWAYS = [
  {
    name: 'Moyasar',
    logo: 'م',
    logoColor: 'bg-green-500',
    coverage: 'السعودية + الخليج',
    fee: '2.9%',
    fixedFee: '1 ر.س',
    supports: ['مدى', 'VISA', 'Mastercard', 'Apple Pay'],
    pros: ['أبسط API في السوق السعودي', 'SDK لـ Laravel جاهز', 'توثيق عربي', 'مجاني بلا اشتراك شهري'],
    cons: ['متاح أساساً في السعودية', 'يتطلب سجل تجاري سعودي'],
    activation: '3–7 أيام',
    recommended: true,
    badge: 'موصى به للخليج',
    url: 'https://moyasar.com',
    docsUrl: 'https://docs.moyasar.com',
  },
  {
    name: 'Paymob',
    logo: 'P',
    logoColor: 'bg-blue-500',
    coverage: 'مصر + MENA',
    fee: '2.75%',
    fixedFee: 'متغير',
    supports: ['VISA', 'Mastercard', 'ميزة', 'Vodafone Cash', 'Orange Money'],
    pros: ['الأوسع انتشاراً في مصر', 'يدعم المحافظ الرقمية', 'يدعم كاش عند الاستلام'],
    cons: ['تغطية محدودة خارج مصر'],
    activation: '3–5 أيام',
    recommended: true,
    badge: 'موصى به لمصر',
    url: 'https://paymob.com',
    docsUrl: 'https://docs.paymob.com',
  },
  {
    name: 'Tap Payments',
    logo: 'T',
    logoColor: 'bg-indigo-500',
    coverage: 'الخليج + مصر',
    fee: '2.75%',
    fixedFee: 'متغير',
    supports: ['VISA', 'Mastercard', 'مدى', 'Tabby', 'Tamara'],
    pros: ['يغطي 6 دول خليجية + مصر', 'يدعم BNPL (Tabby, Tamara)', 'تكامل سهل'],
    cons: ['رسوم أعلى قليلاً من Moyasar'],
    activation: '5–10 أيام',
    recommended: false,
    badge: 'الأشمل خليجياً',
    url: 'https://www.tap.company',
    docsUrl: 'https://developers.tap.company',
  },
  {
    name: 'Fawry',
    logo: 'F',
    logoColor: 'bg-yellow-500',
    coverage: 'مصر فقط',
    fee: 'مخصص',
    fixedFee: 'مخصص',
    supports: ['فاوري', 'بطاقات بنكية', 'كاش'],
    pros: ['+160,000 نقطة بيع في مصر', 'مناسب لمن لا يملك بطاقة بنكية'],
    cons: ['تكامل تقني أصعب', 'رسوم غير شفافة'],
    activation: '7–14 يوم',
    recommended: false,
    badge: 'كاش مصر',
    url: 'https://fawrypay.com',
    docsUrl: 'https://developer.fawrystaging.com',
  },
  {
    name: 'Stripe',
    logo: 'S',
    logoColor: 'bg-purple-500',
    coverage: 'عالمي (135+ دولة)',
    fee: '2.9%',
    fixedFee: '$0.30',
    supports: ['VISA', 'Mastercard', 'Apple Pay', 'Google Pay', 'AMEX'],
    pros: ['أقوى API في العالم', 'يدعم 135+ عملة', 'اشتراكات متكررة', 'لوحة تحكم ممتازة'],
    cons: ['لا يدعم مدى والبطاقات المحلية', 'يتطلب سجل تجاري دولي'],
    activation: 'فوري',
    recommended: false,
    badge: 'للمدفوعات الدولية',
    url: 'https://stripe.com',
    docsUrl: 'https://docs.stripe.com',
  },
  {
    name: 'PayTabs',
    logo: 'PT',
    logoColor: 'bg-teal-500',
    coverage: 'MENA + 49 دولة',
    fee: '2.95%',
    fixedFee: 'متغير',
    supports: ['VISA', 'Mastercard', 'مدى', 'AMEX', 'BNPL'],
    pros: ['يغطي 49 دولة', 'يدعم BNPL والاشتراكات', 'شهادات PCI DSS'],
    cons: ['رسوم أعلى', 'واجهة تطوير أقل حداثة'],
    activation: '7–14 يوم',
    recommended: false,
    badge: 'الأشمل MENA',
    url: 'https://www.paytabs.com',
    docsUrl: 'https://developers.paytabs.com',
  },
];

const MEETING_PLATFORMS = [
  {
    name: 'PlugNMeet',
    type: 'self-hosted',
    typeBadge: 'مستضاف ذاتياً',
    typeColor: 'green',
    price: 'مجاني',
    priceNote: '+ تكلفة الخادم (~$4/شهر)',
    quality: 5,
    difficulty: 'متوسط',
    features: ['غرف جانبية (Breakout Rooms)', 'تسجيل الجلسات', 'مشاركة الشاشة والملفات', 'لوحة تحكم للمعلم', 'SDK لـ React جاهز', 'واجهة تدعم RTL'],
    cons: ['يحتاج إعداد خادم منفصل'],
    recommended: true,
    badge: 'الأفضل للمشروع',
    url: 'https://www.plugnmeet.com',
    docsUrl: 'https://docs.plugnmeet.com',
    github: 'https://github.com/mynaparrot/plugNmeet-server',
    monthlyCost: '~$4–8',
    scenario: '50 جلسة × 20 طالب × 60 دقيقة',
  },
  {
    name: 'BigBlueButton',
    type: 'self-hosted',
    typeBadge: 'مستضاف ذاتياً',
    typeColor: 'blue',
    price: 'مجاني',
    priceNote: '+ تكلفة الخادم (~$9/شهر)',
    quality: 5,
    difficulty: 'مرتفع',
    features: ['سبورة تفاعلية', 'تصويت واختبارات مباشرة', 'تسجيل الجلسات', 'غرف جانبية', 'مصمم للتعليم'],
    cons: ['يحتاج خادم أقوى (8 GB RAM+)', 'تثبيت أصعب'],
    recommended: false,
    badge: 'الأقوى تعليمياً',
    url: 'https://bigbluebutton.org',
    docsUrl: 'https://docs.bigbluebutton.org',
    github: 'https://github.com/bigbluebutton/bigbluebutton',
    monthlyCost: '~$9–19',
    scenario: '50 جلسة × 20 طالب × 60 دقيقة',
  },
  {
    name: 'Jitsi Meet',
    type: 'self-hosted',
    typeBadge: 'مستضاف ذاتياً',
    typeColor: 'teal',
    price: 'مجاني',
    priceNote: '+ تكلفة الخادم (~$4/شهر)',
    quality: 4,
    difficulty: 'سهل',
    features: ['سهل التثبيت جداً', 'مشاركة الشاشة', 'واجهة مألوفة', 'تسجيل الجلسات'],
    cons: ['أقل ميزات تعليمية', 'أداء أقل جودة عند كثرة المشاركين'],
    recommended: false,
    badge: 'الأسهل نشراً',
    url: 'https://jitsi.org',
    docsUrl: 'https://jitsi.github.io/handbook',
    github: 'https://github.com/jitsi/jitsi-meet',
    monthlyCost: '~$4–8',
    scenario: '50 جلسة × 20 طالب × 60 دقيقة',
  },
  {
    name: 'Daily.co',
    type: 'saas',
    typeBadge: 'سحابي SaaS',
    typeColor: 'orange',
    price: '$0.004',
    priceNote: 'لكل مشارك/دقيقة',
    quality: 5,
    difficulty: 'منخفض جداً',
    features: ['لا يحتاج خادم', 'SDK لـ React جاهز', 'جودة عالية جداً', 'دعم فني ممتاز'],
    cons: ['تكلفة مرتفعة عند الاستخدام المكثف', '~$240/شهر لـ 50 جلسة'],
    recommended: false,
    badge: 'الأسهل تكاملاً',
    url: 'https://www.daily.co',
    docsUrl: 'https://docs.daily.co',
    monthlyCost: '~$240',
    scenario: '50 جلسة × 20 طالب × 60 دقيقة',
  },
  {
    name: 'Agora',
    type: 'saas',
    typeBadge: 'سحابي SaaS',
    typeColor: 'red',
    price: '$0.0099',
    priceNote: 'لكل مشارك/دقيقة (فيديو)',
    quality: 5,
    difficulty: 'منخفض',
    features: ['بنية تحتية قوية في الشرق الأوسط', 'جودة صوت وفيديو عالية', 'SDK لجميع المنصات'],
    cons: ['الأغلى في القائمة', '~$594/شهر لـ 50 جلسة'],
    recommended: false,
    badge: 'الأقوى بالمنطقة',
    url: 'https://www.agora.io',
    docsUrl: 'https://docs.agora.io',
    monthlyCost: '~$594',
    scenario: '50 جلسة × 20 طالب × 60 دقيقة',
  },
];

const STAGES = [
  { label: 'الإطلاق', students: '0–200', server: 'Hetzner CX22 × 2', cost: '~$14–20', color: 'indigo' },
  { label: 'النمو', students: '200–1,000', server: 'Hetzner CX32 × 2', cost: '~$18–30', color: 'violet' },
  { label: 'التوسع', students: '1,000+', server: 'DigitalOcean × 2 + Managed DB', cost: '~$120–180', color: 'purple' },
];

/* ─── Sub-components ──────────────────────────────────────────── */
function SectionHeader({ icon, title, subtitle, gradient }) {
  return (
    <div className="text-center mb-14">
      <div className={`inline-flex items-center gap-3 ${gradient} text-white text-sm font-bold px-5 py-2.5 rounded-2xl mb-5 shadow-lg`}>
        {icon}
        <span>{title}</span>
      </div>
      <h2 className="text-3xl lg:text-4xl font-black text-slate-900 mb-3">{subtitle}</h2>
    </div>
  );
}

function Badge({ text, recommended }) {
  return recommended
    ? <span className="inline-flex items-center gap-1 bg-[#4F46E5] text-white text-[10px] font-black px-2.5 py-1 rounded-full"><StarIcon />{text}</span>
    : <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-600 text-[10px] font-bold px-2.5 py-1 rounded-full">{text}</span>;
}

function QualityStars({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} className={i <= rating ? 'text-yellow-400' : 'text-slate-200'}><StarIcon /></span>
      ))}
    </div>
  );
}

/* ─── Estimation Data ─────────────────────────────────────────── */
const PART_A = [
  {
    id: 'A1',
    title: 'تطبيق الطالب',
    titleEn: 'Student Web App',
    hours: 82,
    egp: 28700,
    usd: 574,
    color: 'indigo',
    status: 'completed',
    items: [
      { name: 'إعداد المشروع (Vite, React, Tailwind, RTL)', hours: 4 },
      { name: 'المصادقة — تسجيل، دخول، خروج', hours: 8 },
      { name: 'الصفحة الرئيسية — Hero، المقررات، الفئات، الشهادات', hours: 12 },
      { name: 'قائمة المقررات — بحث وفلترة', hours: 8 },
      { name: 'صفحة تفاصيل المقرر — الدروس، المراجعات، التسجيل', hours: 12 },
      { name: 'مقرراتي — التقدم في الدروس', hours: 6 },
      { name: 'صفحة الدفع (واجهة)', hours: 8 },
      { name: 'المكونات المشتركة — Navbar، Footer، بطاقات', hours: 10 },
      { name: 'حالة التطبيق وطبقة API', hours: 14 },
    ],
  },
  {
    id: 'A2',
    title: 'لوحة المعلم',
    titleEn: 'Instructor Dashboard',
    hours: 44,
    egp: 15400,
    usd: 308,
    color: 'violet',
    status: 'completed',
    items: [
      { name: 'إعداد المشروع + تخطيط Sidebar', hours: 4 },
      { name: 'التخطيط — Sidebar، Header، موبايل', hours: 6 },
      { name: 'تبويب النظرة العامة — KPIs، إجراءات سريعة', hours: 6 },
      { name: 'تبويب المقررات — جدول وإضافة وحذف', hours: 6 },
      { name: 'تبويب الطلاب — جدول بيانات التسجيل', hours: 4 },
      { name: 'تبويب التحليلات — مخططات الإيرادات والتسجيل', hours: 8 },
      { name: 'تبويب الإعدادات — نموذج الملف الشخصي', hours: 4 },
      { name: 'نافذة إضافة مقرر — نموذج متعدد الحقول', hours: 6 },
    ],
  },
  {
    id: 'A3',
    title: 'Backend API',
    titleEn: 'Laravel 13 API',
    hours: 63,
    egp: 22050,
    usd: 441,
    color: 'emerald',
    status: 'completed',
    items: [
      { name: 'إعداد Laravel 13 + Sanctum + CORS', hours: 6 },
      { name: 'API المصادقة — تسجيل، دخول، خروج', hours: 8 },
      { name: 'API المقررات — قائمة، تفاصيل، بحث', hours: 10 },
      { name: 'API الفئات', hours: 3 },
      { name: 'API المدرسين', hours: 4 },
      { name: 'API الشهادات', hours: 3 },
      { name: 'API التسجيل', hours: 6 },
      { name: 'API قائمة المفضلة', hours: 5 },
      { name: 'API تقدم الدروس', hours: 6 },
      { name: 'API الكوبونات', hours: 6 },
      { name: 'قاعدة البيانات — 11 نموذجاً و11 migration', hours: 6 },
    ],
  },
];

const PART_B = [
  {
    id: 'B1',
    title: 'بوابة الدفع — Moyasar',
    hours: 36,
    egp: 12600,
    usd: 252,
    color: 'green',
    items: [
      { name: 'ربط نموذج الدفع بـ Moyasar API', hours: 10 },
      { name: 'صفحة نجاح الدفع', hours: 4 },
      { name: 'صفحة فشل الدفع / إعادة المحاولة', hours: 4 },
      { name: 'Webhook → تسجيل تلقائي للطالب', hours: 8 },
      { name: 'إيصال وفاتورة بريد إلكتروني تلقائية', hours: 6 },
      { name: 'ربط الكوبون عند الدفع', hours: 4 },
    ],
  },
  {
    id: 'B2',
    title: 'الفصول المباشرة — PlugNMeet',
    hours: 58,
    egp: 20300,
    usd: 406,
    color: 'blue',
    items: [
      { name: 'نشر PlugNMeet على الخادم', hours: 6 },
      { name: 'Backend: جلسات، قاعدة بيانات، API', hours: 14 },
      { name: 'الطالب: قائمة الجلسات القادمة', hours: 6 },
      { name: 'الطالب: صفحة دخول الفصل', hours: 8 },
      { name: 'المعلم: جدولة جلسة جديدة', hours: 8 },
      { name: 'تقويم الفصول المشترك', hours: 4 },
      { name: 'تسجيل الجلسات على التخزين السحابي', hours: 6 },
      { name: 'تتبع الحضور', hours: 6 },
    ],
  },
  {
    id: 'B3',
    title: 'لوحة تحكم الأدمن',
    hours: 58,
    egp: 20300,
    usd: 406,
    color: 'orange',
    items: [
      { name: 'نظرة عامة — إحصاءات حية وإيرادات', hours: 8 },
      { name: 'إدارة المستخدمين — عرض، تعليق، تفعيل', hours: 10 },
      { name: 'إدارة المقررات — CRUD كامل + الموافقة', hours: 10 },
      { name: 'إدارة الفئات', hours: 5 },
      { name: 'إدارة الكوبونات', hours: 5 },
      { name: 'الإيرادات والمدفوعات — تقارير وتصدير', hours: 10 },
      { name: 'الإشراف على الجلسات المباشرة', hours: 5 },
      { name: 'صلاحيات الأدمن وحماية المسارات', hours: 5 },
    ],
  },
  {
    id: 'B4',
    title: 'لوحة المعلم — ربط ومكتمل',
    hours: 48,
    egp: 16800,
    usd: 336,
    color: 'violet',
    items: [
      { name: 'ربط 5 تبويبات بالـ API الحقيقي', hours: 14 },
      { name: 'تدفق إضافة مقرر مع رفع الفيديو', hours: 8 },
      { name: 'محرر الدروس والمحتوى', hours: 14 },
      { name: 'تبويب الجلسات المباشرة', hours: 6 },
      { name: 'تبويب الأرباح والمدفوعات', hours: 6 },
    ],
  },
  {
    id: 'B5',
    title: 'ميزات الذكاء الاصطناعي',
    hours: 74,
    egp: 25900,
    usd: 518,
    color: 'purple',
    items: [
      { name: 'مولّد اختبارات تلقائي من محتوى الدرس', hours: 14 },
      { name: 'توصيات مخصصة لكل طالب', hours: 18 },
      { name: 'Chatbot لكل مقرر', hours: 22 },
      { name: 'ملخصات الدروس التلقائية', hours: 8 },
      { name: 'نسخ الفيديو بـ Whisper AI', hours: 12 },
    ],
  },
  {
    id: 'B6',
    title: 'الإشعارات والبريد الإلكتروني',
    hours: 32,
    egp: 11200,
    usd: 224,
    color: 'sky',
    items: [
      { name: 'إيميلات المعاملات — ترحيب، تسجيل، فاتورة', hours: 8 },
      { name: 'مركز الإشعارات داخل التطبيق', hours: 14 },
      { name: 'إشعارات Push للمتصفح', hours: 10 },
    ],
  },
  {
    id: 'B7',
    title: 'النشر والبنية التحتية',
    hours: 16,
    egp: 5600,
    usd: 112,
    color: 'slate',
    items: [
      { name: 'CI/CD pipeline — GitHub Actions', hours: 6 },
      { name: 'تخزين سحابي للملفات والفيديو', hours: 4 },
      { name: 'إعداد Cloudflare CDN', hours: 3 },
      { name: 'SSL والدومين وإعدادات DNS', hours: 3 },
    ],
  },
  {
    id: 'QA',
    title: 'اختبار وضمان الجودة',
    hours: 44,
    egp: 15400,
    usd: 308,
    color: 'rose',
    items: [
      { name: 'اختبار شامل لجميع تدفقات المستخدم', hours: 18 },
      { name: 'إصلاح الأخطاء من QA', hours: 16 },
      { name: 'مراجعة وصقل واجهة RTL العربية', hours: 10 },
    ],
  },
];

const TIMELINE = [
  { week: 'الأسبوع 1', phase: 'بوابة الدفع', deliverable: 'الدفع يعمل، التسجيل تلقائي، الفواتير تُرسل', color: 'green' },
  { week: 'الأسبوع 2–3', phase: 'الفصول المباشرة', deliverable: 'PlugNMeet منشور، الطلاب يدخلون والمعلمون يجدولون', color: 'blue' },
  { week: 'الأسبوع 4–5', phase: 'الأدمن + المعلم', deliverable: 'لوحة الأدمن حية، لوحة المعلم مربوطة بالـ API', color: 'orange' },
  { week: 'الأسبوع 6–7', phase: 'الذكاء الاصطناعي', deliverable: 'مولّد اختبارات، Chatbot، توصيات، ملخصات، نسخ', color: 'purple' },
  { week: 'الأسبوع 8', phase: 'الإشعارات + النشر', deliverable: 'إيميلات، إشعارات Push، CI/CD، CDN، SSL — المنصة حية', color: 'indigo' },
];

const RUNNING_COSTS = [
  { stage: 'الإطلاق', students: '0–200 طالب', cost: '$27–$81', color: 'green' },
  { stage: 'النمو', students: '200–1,000 طالب', cost: '$216–$276', color: 'amber' },
  { stage: 'التوسع', students: '1,000+ طالب', cost: '$460–$1,180', color: 'red' },
];

const COLOR_MAP = {
  indigo: { bg: 'bg-indigo-500', light: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200' },
  violet: { bg: 'bg-violet-500', light: 'bg-violet-50', text: 'text-violet-700', border: 'border-violet-200' },
  emerald: { bg: 'bg-emerald-500', light: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  green: { bg: 'bg-green-500', light: 'bg-green-50', text: 'text-green-700', border: 'border-green-200' },
  blue: { bg: 'bg-blue-500', light: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  orange: { bg: 'bg-orange-500', light: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' },
  purple: { bg: 'bg-purple-500', light: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  sky: { bg: 'bg-sky-500', light: 'bg-sky-50', text: 'text-sky-700', border: 'border-sky-200' },
  slate: { bg: 'bg-slate-500', light: 'bg-slate-50', text: 'text-slate-700', border: 'border-slate-200' },
  rose: { bg: 'bg-rose-500', light: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' },
  amber: { bg: 'bg-amber-500', light: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  red:   { bg: 'bg-red-500',   light: 'bg-red-50',   text: 'text-red-700',   border: 'border-red-200'   },
  teal:  { bg: 'bg-teal-500',  light: 'bg-teal-50',  text: 'text-teal-700',  border: 'border-teal-200'  },
};

/* ─── Tabs ────────────────────────────────────────────────────── */
const TABS = [
  { id: 'vps', label: 'استضافة VPS', icon: <ServerIcon /> },
  { id: 'payment', label: 'بوابات الدفع', icon: <CreditCardIcon /> },
  { id: 'meeting', label: 'الفصول المباشرة', icon: <VideoIcon /> },
  { id: 'estimation', label: 'تقدير التكلفة', icon: <DocIcon /> },
];

/* ─── Page ────────────────────────────────────────────────────── */
export default function PricingPage() {
  const [activeTab, setActiveTab] = useState('vps');
  const [expandedVPS, setExpandedVPS] = useState(null);
  const [expandedGW, setExpandedGW] = useState(null);
  const [expandedMeet, setExpandedMeet] = useState(null);

  return (
    <div className="min-h-screen bg-[#F9FAFB]">

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-white border-b border-slate-100">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 -mr-40 -mt-40 w-[500px] h-[500px] bg-[#4F46E5]/6 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-[400px] h-[400px] bg-[#F5C754]/10 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-[#4F46E5]/10 text-[#4F46E5] text-xs font-black px-4 py-2 rounded-full mb-6">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4F46E5] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4F46E5]" />
            </span>
            شفافية كاملة في الخيارات التقنية
          </div>
          <h1 className="text-4xl lg:text-6xl font-black text-slate-900 mb-5 leading-tight">
            أسعار الاستضافة<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#4F46E5] to-[#818CF8]">والخدمات التقنية</span>
          </h1>
          <p className="text-slate-500 text-lg font-medium max-w-2xl mx-auto mb-10">
            مقارنة شاملة لخوادم VPS وبوابات الدفع ومنصات الفصول المباشرة — كل ما تحتاجه لاتخاذ القرار الصحيح.
          </p>

          {/* Summary pills */}
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { label: 'تكلفة الاستضافة', value: '~$8/شهر', color: 'bg-indigo-50 text-indigo-700 border-indigo-100' },
              { label: 'رسوم الدفع', value: '2.75–2.9%', color: 'bg-green-50 text-green-700 border-green-100' },
              { label: 'الفصول المباشرة', value: 'مجاني', color: 'bg-violet-50 text-violet-700 border-violet-100' },
              { label: 'إجمالي شهري', value: '~$14–20', color: 'bg-amber-50 text-amber-700 border-amber-100' },
            ].map(p => (
              <div key={p.label} className={`border ${p.color} rounded-2xl px-5 py-3 text-center`}>
                <div className="text-xs font-bold opacity-70 mb-0.5">{p.label}</div>
                <div className="text-xl font-black">{p.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TABS ─────────────────────────────────────────────── */}
      <div className="sticky top-[69px] z-30 bg-white border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto gap-1 py-2 no-scrollbar">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#4F46E5] text-white shadow-md'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* ══ VPS TAB ═══════════════════════════════════════════ */}
        {activeTab === 'vps' && (
          <div>
            <SectionHeader
              icon={<ServerIcon />}
              title="خوادم VPS"
              subtitle="اختر الخادم المناسب لمنصتك"
              gradient="bg-gradient-to-l from-[#4F46E5] to-[#6366F1]"
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
              {VPS_PLANS.map((vps, i) => (
                <div
                  key={vps.provider}
                  className={`bg-white rounded-3xl border-2 transition-all duration-300 overflow-hidden ${
                    vps.recommended ? 'border-[#4F46E5] shadow-xl shadow-[#4F46E5]/10' : 'border-slate-100 shadow-md hover:shadow-lg hover:border-slate-200'
                  }`}
                >
                  {vps.recommended && (
                    <div className="bg-gradient-to-l from-[#4F46E5] to-[#6366F1] text-white text-xs font-black text-center py-2 tracking-wide">
                      ★ التوصية الأولى للمشروع
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-2xl">{vps.flag}</span>
                          <h3 className="text-xl font-black text-slate-900">{vps.provider}</h3>
                        </div>
                        <p className="text-slate-400 text-xs font-medium">{vps.tagline}</p>
                      </div>
                      <Badge text={vps.badge} recommended={vps.recommended} />
                    </div>

                    {/* Plans table */}
                    <div className="bg-slate-50 rounded-2xl overflow-hidden mb-4">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-slate-100">
                            <th className="text-right px-4 py-2.5 text-xs font-black text-slate-400 uppercase">الخطة</th>
                            <th className="text-center px-3 py-2.5 text-xs font-black text-slate-400 uppercase">CPU</th>
                            <th className="text-center px-3 py-2.5 text-xs font-black text-slate-400 uppercase">RAM</th>
                            <th className="text-center px-3 py-2.5 text-xs font-black text-slate-400 uppercase">السعر</th>
                          </tr>
                        </thead>
                        <tbody>
                          {vps.plans.map((plan, pi) => (
                            <tr key={plan.name} className={pi < vps.plans.length - 1 ? 'border-b border-slate-100' : ''}>
                              <td className="px-4 py-3 font-black text-slate-800">{plan.name}</td>
                              <td className="px-3 py-3 text-center text-slate-600 font-medium text-xs">{plan.cpu}</td>
                              <td className="px-3 py-3 text-center text-slate-600 font-medium text-xs">{plan.ram}</td>
                              <td className="px-3 py-3 text-center">
                                <span className={`font-black text-sm ${vps.recommended ? 'text-[#4F46E5]' : 'text-slate-800'}`}>{plan.price}</span>
                                <span className="text-slate-400 text-[10px] font-medium">/شهر</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Pros/cons toggle */}
                    <button
                      onClick={() => setExpandedVPS(expandedVPS === i ? null : i)}
                      className="w-full text-right text-xs font-bold text-[#4F46E5] hover:text-[#4338CA] py-1 transition-colors flex items-center justify-between"
                    >
                      <span>{expandedVPS === i ? '▲ إخفاء التفاصيل' : '▼ عرض المميزات والعيوب'}</span>
                    </button>

                    {expandedVPS === i && (
                      <div className="mt-3 space-y-3 pt-3 border-t border-slate-100">
                        <div>
                          <p className="text-xs font-black text-green-600 mb-2">المميزات</p>
                          <ul className="space-y-1.5">
                            {vps.pros.map(p => (
                              <li key={p} className="flex items-start gap-2 text-xs text-slate-600 font-medium">
                                <span className="text-green-500 mt-0.5 flex-shrink-0"><CheckIcon /></span>{p}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="text-xs font-black text-red-500 mb-2">العيوب</p>
                          <ul className="space-y-1.5">
                            {vps.cons.map(c => (
                              <li key={c} className="flex items-start gap-2 text-xs text-slate-500 font-medium">
                                <span className="text-red-400 mt-0.5 flex-shrink-0"><XIcon /></span>{c}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    <a
                      href={vps.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-4 flex items-center justify-center gap-2 w-full py-3 rounded-2xl text-sm font-black transition-all ${
                        vps.recommended
                          ? 'bg-[#4F46E5] text-white hover:bg-[#4338CA] shadow-md shadow-[#4F46E5]/20'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      زيارة الموقع <LinkIcon />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Recommended stage plan */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-md p-8 mb-6">
              <h3 className="text-xl font-black text-slate-900 mb-6 text-center">خطة الاستضافة المقترحة حسب مرحلة النمو</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {STAGES.map((s, i) => (
                  <div key={s.label} className={`rounded-2xl p-5 border-2 ${i === 0 ? 'border-[#4F46E5] bg-[#4F46E5]/5' : 'border-slate-100 bg-slate-50'}`}>
                    <div className={`text-xs font-black mb-1 ${i === 0 ? 'text-[#4F46E5]' : 'text-slate-400'}`}>المرحلة {i + 1}</div>
                    <div className="text-lg font-black text-slate-900 mb-1">{s.label}</div>
                    <div className="text-xs text-slate-500 font-medium mb-3">{s.students} طالب</div>
                    <div className="text-xs text-slate-600 font-bold mb-3">{s.server}</div>
                    <div className={`text-2xl font-black ${i === 0 ? 'text-[#4F46E5]' : 'text-slate-800'}`}>{s.cost}<span className="text-xs font-medium text-slate-400">/شهر</span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ══ PAYMENT TAB ═══════════════════════════════════════ */}
        {activeTab === 'payment' && (
          <div>
            <SectionHeader
              icon={<CreditCardIcon />}
              title="بوابات الدفع"
              subtitle="ادفع بأمان في كل مكان"
              gradient="bg-gradient-to-l from-emerald-500 to-teal-500"
            />

            {/* Recommended strategy */}
            <div className="bg-gradient-to-l from-[#4F46E5] to-[#6366F1] rounded-3xl p-6 mb-10 text-white">
              <h3 className="font-black text-lg mb-4">الاستراتيجية المقترحة للمنصة</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { market: 'السوق السعودي / الخليجي', gateway: 'Moyasar', note: 'الأساسي' },
                  { market: 'السوق المصري', gateway: 'Paymob + Fawry', note: 'الأساسي + كاش اختياري' },
                  { market: 'المدفوعات الدولية', gateway: 'Stripe', note: 'احتياطي' },
                ].map(s => (
                  <div key={s.market} className="bg-white/15 rounded-2xl p-4 backdrop-blur-sm">
                    <div className="text-[10px] font-bold opacity-75 mb-1">{s.market}</div>
                    <div className="text-lg font-black mb-1">{s.gateway}</div>
                    <div className="text-[10px] bg-white/20 rounded-full px-2 py-0.5 inline-block font-bold">{s.note}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {PAYMENT_GATEWAYS.map((gw, i) => (
                <div
                  key={gw.name}
                  className={`bg-white rounded-3xl border-2 overflow-hidden transition-all duration-300 ${
                    gw.recommended ? 'border-[#4F46E5] shadow-xl shadow-[#4F46E5]/10' : 'border-slate-100 shadow-md hover:shadow-lg hover:border-slate-200'
                  }`}
                >
                  {gw.recommended && (
                    <div className="bg-gradient-to-l from-[#4F46E5] to-[#6366F1] text-white text-xs font-black text-center py-1.5">
                      ★ موصى به
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 ${gw.logoColor} rounded-2xl flex items-center justify-center text-white font-black text-sm shadow-md`}>
                          {gw.logo}
                        </div>
                        <div>
                          <h3 className="font-black text-slate-900 text-lg leading-none">{gw.name}</h3>
                          <p className="text-slate-400 text-[11px] font-medium mt-0.5">{gw.coverage}</p>
                        </div>
                      </div>
                      <Badge text={gw.badge} recommended={gw.recommended} />
                    </div>

                    {/* Fee display */}
                    <div className="bg-slate-50 rounded-2xl p-4 mb-4 flex items-center justify-between">
                      <div className="text-center">
                        <div className="text-[10px] font-bold text-slate-400 mb-1">رسوم المعاملة</div>
                        <div className={`text-2xl font-black ${gw.recommended ? 'text-[#4F46E5]' : 'text-slate-800'}`}>{gw.fee}</div>
                      </div>
                      <div className="w-px h-10 bg-slate-200" />
                      <div className="text-center">
                        <div className="text-[10px] font-bold text-slate-400 mb-1">رسوم ثابتة</div>
                        <div className="text-sm font-black text-slate-700">{gw.fixedFee}</div>
                      </div>
                      <div className="w-px h-10 bg-slate-200" />
                      <div className="text-center">
                        <div className="text-[10px] font-bold text-slate-400 mb-1">التفعيل</div>
                        <div className="text-xs font-bold text-slate-600">{gw.activation}</div>
                      </div>
                    </div>

                    {/* Supported methods */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {gw.supports.map(s => (
                        <span key={s} className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2.5 py-1 rounded-full">{s}</span>
                      ))}
                    </div>

                    {/* Toggle details */}
                    <button
                      onClick={() => setExpandedGW(expandedGW === i ? null : i)}
                      className="w-full text-xs font-bold text-[#4F46E5] hover:text-[#4338CA] py-1 transition-colors flex items-center justify-between"
                    >
                      <span>{expandedGW === i ? '▲ إخفاء التفاصيل' : '▼ عرض المميزات والعيوب'}</span>
                    </button>

                    {expandedGW === i && (
                      <div className="mt-3 space-y-3 pt-3 border-t border-slate-100">
                        <div>
                          <p className="text-xs font-black text-green-600 mb-2">المميزات</p>
                          <ul className="space-y-1.5">
                            {gw.pros.map(p => (
                              <li key={p} className="flex items-start gap-2 text-xs text-slate-600 font-medium">
                                <span className="text-green-500 mt-0.5 flex-shrink-0"><CheckIcon /></span>{p}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="text-xs font-black text-red-500 mb-2">العيوب</p>
                          <ul className="space-y-1.5">
                            {gw.cons.map(c => (
                              <li key={c} className="flex items-start gap-2 text-xs text-slate-500 font-medium">
                                <span className="text-red-400 mt-0.5 flex-shrink-0"><XIcon /></span>{c}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    <div className="flex gap-2 mt-4">
                      <a href={gw.url} target="_blank" rel="noopener noreferrer"
                        className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-2xl text-xs font-black transition-all ${gw.recommended ? 'bg-[#4F46E5] text-white hover:bg-[#4338CA]' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                        الموقع <LinkIcon />
                      </a>
                      <a href={gw.docsUrl} target="_blank" rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-2xl text-xs font-black bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all">
                        التوثيق <LinkIcon />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ MEETING TAB ═══════════════════════════════════════ */}
        {activeTab === 'meeting' && (
          <div>
            <SectionHeader
              icon={<VideoIcon />}
              title="الفصول المباشرة"
              subtitle="اختر منصة التعليم الافتراضي"
              gradient="bg-gradient-to-l from-violet-500 to-purple-500"
            />

            {/* Cost comparison callout */}
            <div className="bg-amber-50 border-2 border-amber-200 rounded-3xl p-6 mb-10 flex items-start gap-4">
              <div className="w-10 h-10 bg-amber-400 rounded-2xl flex items-center justify-center text-white font-black text-xl flex-shrink-0">💡</div>
              <div>
                <h4 className="font-black text-amber-800 mb-1">لماذا الاستضافة الذاتية أفضل بكثير؟</h4>
                <p className="text-amber-700 text-sm font-medium">
                  سيناريو: <strong>50 جلسة × 20 طالب × 60 دقيقة</strong> شهرياً
                </p>
                <div className="flex flex-wrap gap-3 mt-3">
                  <span className="bg-green-100 text-green-700 text-xs font-black px-3 py-1.5 rounded-full">PlugNMeet: ~$4–8/شهر</span>
                  <span className="bg-orange-100 text-orange-700 text-xs font-black px-3 py-1.5 rounded-full">Daily.co: ~$240/شهر</span>
                  <span className="bg-red-100 text-red-700 text-xs font-black px-3 py-1.5 rounded-full">Agora: ~$594/شهر</span>
                  <span className="bg-amber-100 text-amber-800 text-xs font-black px-3 py-1.5 rounded-full">التوفير: 30–70× أرخص</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {MEETING_PLATFORMS.map((m, i) => (
                <div
                  key={m.name}
                  className={`bg-white rounded-3xl border-2 overflow-hidden transition-all duration-300 ${
                    m.recommended ? 'border-[#4F46E5] shadow-xl shadow-[#4F46E5]/10' : 'border-slate-100 shadow-md hover:shadow-lg hover:border-slate-200'
                  }`}
                >
                  {m.recommended && (
                    <div className="bg-gradient-to-l from-[#4F46E5] to-[#6366F1] text-white text-xs font-black text-center py-2">
                      ★ التوصية الأولى للمشروع
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-black text-slate-900 mb-1">{m.name}</h3>
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-black px-2.5 py-1 rounded-full ${
                            m.type === 'self-hosted'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-orange-100 text-orange-700'
                          }`}>{m.typeBadge}</span>
                          <QualityStars rating={m.quality} />
                        </div>
                      </div>
                      <Badge text={m.badge} recommended={m.recommended} />
                    </div>

                    {/* Price highlight */}
                    <div className={`rounded-2xl p-4 mb-4 flex items-center justify-between ${m.recommended ? 'bg-[#4F46E5]/8' : 'bg-slate-50'}`}>
                      <div>
                        <div className="text-[10px] font-bold text-slate-400 mb-0.5">السعر</div>
                        <div className={`text-2xl font-black ${m.recommended ? 'text-[#4F46E5]' : 'text-slate-800'}`}>{m.price}</div>
                        <div className="text-[10px] text-slate-500 font-medium">{m.priceNote}</div>
                      </div>
                      <div className="text-left">
                        <div className="text-[10px] font-bold text-slate-400 mb-0.5">صعوبة الإعداد</div>
                        <div className="text-sm font-black text-slate-700">{m.difficulty}</div>
                        <div className={`text-lg font-black mt-1 ${m.recommended ? 'text-[#4F46E5]' : 'text-slate-700'}`}>{m.monthlyCost}<span className="text-xs text-slate-400 font-medium">/شهر</span></div>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="grid grid-cols-2 gap-1.5 mb-4">
                      {m.features.map(f => (
                        <div key={f} className="flex items-start gap-1.5 text-[11px] text-slate-600 font-medium">
                          <span className="text-green-500 mt-0.5 flex-shrink-0"><CheckIcon /></span>{f}
                        </div>
                      ))}
                    </div>

                    {/* Cons */}
                    {m.cons.length > 0 && (
                      <div className="mb-4">
                        {m.cons.map(c => (
                          <div key={c} className="flex items-start gap-1.5 text-[11px] text-slate-500 font-medium">
                            <span className="text-red-400 mt-0.5 flex-shrink-0"><XIcon /></span>{c}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Links */}
                    <div className="flex gap-2 mt-4">
                      <a href={m.url} target="_blank" rel="noopener noreferrer"
                        className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-2xl text-xs font-black transition-all ${m.recommended ? 'bg-[#4F46E5] text-white hover:bg-[#4338CA]' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                        الموقع <LinkIcon />
                      </a>
                      <a href={m.docsUrl} target="_blank" rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-2xl text-xs font-black bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all">
                        التوثيق <LinkIcon />
                      </a>
                      {m.github && (
                        <a href={m.github} target="_blank" rel="noopener noreferrer"
                          className="px-3 py-2.5 rounded-2xl text-xs font-black bg-slate-800 text-white hover:bg-slate-700 transition-all">
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ ESTIMATION TAB ════════════════════════════════════ */}
        {activeTab === 'estimation' && (
          <div>
            <SectionHeader
              icon={<DocIcon />}
              title="تقدير التكلفة"
              subtitle="عرض سعر مفصّل للمشروع"
              gradient="bg-gradient-to-l from-amber-500 to-orange-500"
            />

            {/* Pricing basis */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-md p-6 mb-10">
              <h3 className="font-black text-slate-900 text-lg mb-5 flex items-center gap-2">
                <span className="w-7 h-7 bg-[#4F46E5] rounded-xl flex items-center justify-center text-white text-xs font-black">i</span>
                أساس التسعير
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'ملف المطور', value: 'Mid-Senior Laravel + React' },
                  { label: 'السعر بالساعة', value: '350 ج.م (~$7)', highlight: true },
                  { label: 'سعر الصرف', value: '1 USD = 50 ج.م' },
                  { label: 'طريقة التقدير', value: 'يدوي + مساعدة AI' },
                ].map(p => (
                  <div key={p.label} className={`rounded-2xl p-4 ${p.highlight ? 'bg-[#4F46E5] text-white' : 'bg-slate-50'}`}>
                    <div className={`text-[10px] font-bold mb-1 ${p.highlight ? 'text-white/70' : 'text-slate-400'}`}>{p.label}</div>
                    <div className={`text-sm font-black leading-tight ${p.highlight ? 'text-white' : 'text-slate-800'}`}>{p.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Grand total banner */}
            <div className="bg-gradient-to-l from-[#1F2937] to-[#374151] rounded-3xl p-6 mb-10 text-white flex flex-wrap items-center justify-between gap-6">
              <div>
                <div className="text-sm font-bold opacity-60 mb-1">إجمالي المشروع الكامل</div>
                <div className="text-4xl font-black">194,250 ج.م</div>
                <div className="text-[#F5C754] font-black text-xl">$3,885 USD</div>
              </div>
              <div className="flex gap-8">
                <div className="text-center">
                  <div className="text-3xl font-black">555</div>
                  <div className="text-xs font-bold opacity-60">ساعة عمل</div>
                </div>
                <div className="w-px bg-white/20" />
                <div className="text-center">
                  <div className="text-xl font-black text-green-400">189h</div>
                  <div className="text-xs font-bold opacity-60">مكتمل</div>
                </div>
                <div className="w-px bg-white/20" />
                <div className="text-center">
                  <div className="text-xl font-black text-amber-400">366h</div>
                  <div className="text-xs font-bold opacity-60">متبقي</div>
                </div>
              </div>
            </div>

            {/* Progress bar */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-md p-6 mb-10">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-black text-slate-900">نسبة الإنجاز</span>
                <span className="text-sm font-black text-[#4F46E5]">34% مكتمل</span>
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-l from-[#4F46E5] to-[#818CF8] rounded-full" style={{ width: '34%' }} />
              </div>
              <div className="flex justify-between mt-2 text-[11px] font-bold">
                <span className="text-[#4F46E5]">189 ساعة مكتملة</span>
                <span className="text-slate-400">366 ساعة متبقية</span>
              </div>
            </div>

            {/* Part A */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex-1 h-px bg-slate-200" />
                <div className="flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full">
                  <CheckIcon />
                  <span className="text-sm font-black">الجزء أ — العمل المكتمل</span>
                  <span className="text-xs font-bold opacity-70">189 ساعة · 66,150 ج.م · $1,323</span>
                </div>
                <div className="flex-1 h-px bg-slate-200" />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {PART_A.map(m => {
                  const c = COLOR_MAP[m.color];
                  return (
                    <div key={m.id} className={`bg-white rounded-3xl border-2 ${c.border} shadow-md overflow-hidden`}>
                      <div className={`${c.bg} p-4 text-white`}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-black opacity-80">{m.id}</span>
                          <span className="bg-white/20 text-[10px] font-black px-2 py-0.5 rounded-full">✓ مكتمل</span>
                        </div>
                        <h4 className="font-black text-lg leading-tight">{m.title}</h4>
                        <p className="text-xs opacity-75 font-medium">{m.titleEn}</p>
                      </div>
                      <div className="p-4">
                        <div className="grid grid-cols-3 gap-2 mb-4">
                          {[
                            { l: 'الساعات', v: `${m.hours}h` },
                            { l: 'بالجنيه', v: `${m.egp.toLocaleString()}` },
                            { l: 'بالدولار', v: `$${m.usd}` },
                          ].map(s => (
                            <div key={s.l} className={`${c.light} rounded-xl p-2 text-center`}>
                              <div className={`text-xs font-black ${c.text}`}>{s.v}</div>
                              <div className="text-[9px] text-slate-400 font-bold">{s.l}</div>
                            </div>
                          ))}
                        </div>
                        <ul className="space-y-1.5">
                          {m.items.map(item => (
                            <li key={item.name} className="flex items-start justify-between gap-2">
                              <span className="text-[11px] text-slate-600 font-medium flex-1">{item.name}</span>
                              <span className={`text-[10px] font-black ${c.text} flex-shrink-0`}>{item.hours}h</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Part B */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex-1 h-px bg-slate-200" />
                <div className="flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full">
                  <span className="text-sm">⏳</span>
                  <span className="text-sm font-black">الجزء ب — العمل المتبقي</span>
                  <span className="text-xs font-bold opacity-70">366 ساعة · 128,100 ج.م · $2,562</span>
                </div>
                <div className="flex-1 h-px bg-slate-200" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
                {PART_B.map(m => {
                  const c = COLOR_MAP[m.color];
                  return (
                    <div key={m.id} className="bg-white rounded-3xl border border-slate-100 shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                      <div className={`${c.light} border-b ${c.border} p-4`}>
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-xs font-black ${c.text}`}>{m.id}</span>
                          <span className={`${c.bg} text-white text-[10px] font-black px-2 py-0.5 rounded-full`}>{m.hours}h</span>
                        </div>
                        <h4 className="font-black text-slate-900 text-sm leading-tight">{m.title}</h4>
                        <div className="flex gap-2 mt-2">
                          <span className={`text-xs font-black ${c.text}`}>{m.egp.toLocaleString()} ج.م</span>
                          <span className="text-slate-300">·</span>
                          <span className="text-xs font-bold text-slate-500">${m.usd}</span>
                        </div>
                      </div>
                      <div className="p-4">
                        <ul className="space-y-1.5">
                          {m.items.map(item => (
                            <li key={item.name} className="flex items-start justify-between gap-2">
                              <span className="text-[10px] text-slate-500 font-medium flex-1 leading-tight">{item.name}</span>
                              <span className={`text-[10px] font-black ${c.text} flex-shrink-0`}>{item.hours}h</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Summary table */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-md overflow-hidden mb-10">
              <div className="p-6 border-b border-slate-100">
                <h3 className="font-black text-slate-900 text-lg">جدول ملخص المشروع</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      <th className="text-right px-6 py-3 text-xs font-black text-slate-400 uppercase">الوحدة</th>
                      <th className="text-center px-4 py-3 text-xs font-black text-slate-400 uppercase">الساعات</th>
                      <th className="text-center px-4 py-3 text-xs font-black text-slate-400 uppercase">بالجنيه</th>
                      <th className="text-center px-4 py-3 text-xs font-black text-slate-400 uppercase">بالدولار</th>
                      <th className="text-center px-4 py-3 text-xs font-black text-slate-400 uppercase">الحالة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {[...PART_A.map(m => ({ ...m, status: 'مكتمل' })), ...PART_B.map(m => ({ ...m, status: 'متبقي' }))].map(m => {
                      const c = COLOR_MAP[m.color];
                      return (
                        <tr key={m.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-3">
                            <div className="flex items-center gap-2">
                              <span className={`w-6 h-6 ${c.bg} rounded-lg flex items-center justify-center text-white text-[9px] font-black flex-shrink-0`}>{m.id}</span>
                              <span className="font-bold text-slate-800 text-sm">{m.title}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-center font-black text-slate-700">{m.hours}h</td>
                          <td className="px-4 py-3 text-center font-bold text-slate-600">{m.egp.toLocaleString()}</td>
                          <td className="px-4 py-3 text-center font-bold text-slate-600">${m.usd}</td>
                          <td className="px-4 py-3 text-center">
                            <span className={`text-[10px] font-black px-2.5 py-1 rounded-full ${m.status === 'مكتمل' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                              {m.status === 'مكتمل' ? '✓ مكتمل' : '⏳ متبقي'}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                    <tr className="bg-[#4F46E5]/5 border-t-2 border-[#4F46E5]/20">
                      <td className="px-6 py-4"><span className="font-black text-[#4F46E5]">الإجمالي الكامل</span></td>
                      <td className="px-4 py-4 text-center font-black text-[#4F46E5] text-lg">555h</td>
                      <td className="px-4 py-4 text-center font-black text-[#4F46E5]">194,250</td>
                      <td className="px-4 py-4 text-center font-black text-[#4F46E5]">$3,885</td>
                      <td className="px-4 py-4 text-center">
                        <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-[#4F46E5]/10 text-[#4F46E5]">350 ج.م/ساعة</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-md p-6 mb-10">
              <h3 className="font-black text-slate-900 text-lg mb-6">جدول التسليم — 8 أسابيع</h3>
              <div className="space-y-4">
                {TIMELINE.map((t, i) => {
                  const c = COLOR_MAP[t.color];
                  return (
                    <div key={i} className="flex gap-4 items-start">
                      <div className={`w-24 flex-shrink-0 ${c.light} ${c.text} text-[10px] font-black px-3 py-2 rounded-xl text-center leading-tight`}>
                        {t.week}
                      </div>
                      <div className="flex-1 flex items-start gap-3 pt-1">
                        <div className={`w-2 h-2 ${c.bg} rounded-full mt-1.5 flex-shrink-0`} />
                        <div>
                          <div className="font-black text-slate-800 text-sm">{t.phase}</div>
                          <div className="text-xs text-slate-500 font-medium mt-0.5">{t.deliverable}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Monthly running costs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
              <div className="md:col-span-3 mb-2">
                <h3 className="font-black text-slate-900 text-lg">التكاليف الشهرية بعد الإطلاق</h3>
                <p className="text-slate-400 text-xs font-medium mt-1">تشمل الاستضافة، التخزين السحابي، AI API، CDN، والبريد الإلكتروني</p>
              </div>
              {RUNNING_COSTS.map(r => {
                const c = COLOR_MAP[r.color];
                return (
                  <div key={r.stage} className={`bg-white rounded-3xl border-2 ${c.border} p-5`}>
                    <div className={`text-xs font-black ${c.text} mb-1`}>مرحلة {r.stage}</div>
                    <div className="font-black text-slate-900 text-sm mb-2">{r.students}</div>
                    <div className={`text-2xl font-black ${c.text}`}>{r.cost}<span className="text-xs text-slate-400 font-medium">/شهر</span></div>
                  </div>
                );
              })}
            </div>

            {/* Notes */}
            <div className="bg-slate-50 rounded-3xl border border-slate-100 p-6">
              <h4 className="font-black text-slate-700 mb-3 text-sm">ملاحظات وافتراضات</h4>
              <ul className="space-y-2">
                {[
                  'الأسعار بالجنيه المصري والدولار (سعر صرف: 1 USD = 50 ج.م، يونيو 2026)',
                  'يمكن تنظيم الدفع كمراحل (Milestones) حسب كل وحدة',
                  'تكاليف الاستضافة وخدمات الطرف الثالث منفصلة عن رسوم التطوير',
                  'أي ميزات جديدة خارج هذا النطاق تُقدَّر ويُتفق عليها بشكل منفصل',
                  'الأصول التصميمية (شعارات، صور) يوفرها العميل',
                  'المحتوى العربي (عناوين المقررات، الأوصاف) يضيفه العميل أو المعلم',
                ].map(note => (
                  <li key={note} className="flex items-start gap-2 text-xs text-slate-600 font-medium">
                    <span className="text-[#4F46E5] mt-0.5 flex-shrink-0"><CheckIcon /></span>{note}
                  </li>
                ))}
              </ul>
              <div className="mt-4 text-[10px] text-slate-400 font-bold">* العرض صالح لمدة 30 يوماً من تاريخه</div>
            </div>
          </div>
        )}

        {/* ── BOTTOM RECOMMENDATION ─────────────────────────── */}
        <div className="mt-20 bg-gradient-to-l from-[#4F46E5] to-[#818CF8] rounded-3xl p-8 text-white text-center">
          <div className="text-4xl mb-4">🏆</div>
          <h3 className="text-2xl font-black mb-2">التوصيات النهائية</h3>
          <p className="text-white/80 text-sm font-medium mb-8 max-w-xl mx-auto">الخيارات الأمثل لمنصة المساعد في مرحلة الإطلاق</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { icon: '🖥️', title: 'الاستضافة', value: 'Hetzner CX22', note: '~$4/شهر' },
              { icon: '💳', title: 'دفع الخليج', value: 'Moyasar', note: '2.9% + 1 ر.س' },
              { icon: '💳', title: 'دفع مصر', value: 'Paymob', note: '2.75% + رسوم' },
              { icon: '🎥', title: 'فصول مباشرة', value: 'PlugNMeet', note: 'مجاني (خادم فقط)' },
            ].map(r => (
              <div key={r.title} className="bg-white/15 rounded-2xl p-4 backdrop-blur-sm">
                <div className="text-2xl mb-2">{r.icon}</div>
                <div className="text-[10px] font-bold opacity-70 mb-1">{r.title}</div>
                <div className="font-black text-sm mb-1">{r.value}</div>
                <div className="text-[10px] bg-white/20 rounded-full px-2 py-0.5 font-bold">{r.note}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 inline-flex items-center gap-2 bg-white/20 rounded-2xl px-6 py-3 text-sm font-black backdrop-blur-sm">
            إجمالي التكلفة الشهرية للإطلاق: <span className="text-[#F5C754] text-xl">~$14–20</span>
          </div>
        </div>

      </div>
    </div>
  );
}
