import { useState, useRef, useEffect } from 'react';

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
  {
    label: 'الإطلاق',
    students: '0–200',
    server: 'Hetzner CX22 × 2',
    cost: '~$14–20',
    color: 'indigo',
    recommended: true,
    servers: [
      { name: 'خادم التطبيق', spec: 'Hetzner CX22', detail: '2 vCPU · 4 GB RAM · 40 GB SSD', price: '~$4/شهر', role: 'Laravel API + Nginx + MySQL' },
      { name: 'خادم الفصول', spec: 'Hetzner CX22', detail: '2 vCPU · 4 GB RAM · 40 GB SSD', price: '~$4/شهر', role: 'PlugNMeet (فصول مباشرة)' },
    ],
    services: [
      { name: 'Cloudflare CDN', price: 'مجاني', note: 'تسريع + حماية DDoS' },
      { name: 'Cloudflare R2 / Backblaze B2', price: '~$2–6/شهر', note: 'تخزين الملفات والفيديوهات' },
      { name: 'Mailgun / Brevo', price: '~$0–3/شهر', note: 'إيميلات المعاملات' },
    ],
    db: 'MySQL على خادم التطبيق',
    notes: ['مناسب للإطلاق والاختبار', 'يمكن الترقية لاحقاً بدون تغيير الكود', 'النسخ الاحتياطية يومياً من Hetzner'],
  },
  {
    label: 'النمو',
    students: '200–1,000',
    server: 'Hetzner CX32 × 2',
    cost: '~$18–30',
    color: 'violet',
    recommended: false,
    servers: [
      { name: 'خادم التطبيق', spec: 'Hetzner CX32', detail: '4 vCPU · 8 GB RAM · 80 GB SSD', price: '~$9/شهر', role: 'Laravel API + Nginx + Queue Workers' },
      { name: 'خادم الفصول', spec: 'Hetzner CX32', detail: '4 vCPU · 8 GB RAM · 80 GB SSD', price: '~$9/شهر', role: 'PlugNMeet + MediaServer' },
    ],
    services: [
      { name: 'Cloudflare CDN', price: 'مجاني', note: 'تسريع عالمي' },
      { name: 'Cloudflare R2 / S3', price: '~$5–10/شهر', note: 'تخزين متوسع للمحتوى' },
      { name: 'Redis (على خادم التطبيق)', price: 'مجاني', note: 'Cache وQueue' },
      { name: 'Mailgun', price: '~$5/شهر', note: 'إيميلات + Notifications' },
    ],
    db: 'MySQL منفصل (خادم التطبيق) أو Hetzner DBaaS',
    notes: ['فصل قواعد البيانات عن التطبيق يصبح ضرورياً', 'تفعيل Redis للـ Cache يرفع الأداء بشكل ملحوظ', 'مراقبة مستمرة بـ UptimeRobot أو Betterstack'],
  },
  {
    label: 'التوسع',
    students: '1,000+',
    server: 'DigitalOcean × 2 + Managed DB',
    cost: '~$120–180',
    color: 'purple',
    recommended: false,
    servers: [
      { name: 'خادم التطبيق', spec: 'DO General Purpose', detail: '4 vCPU · 8 GB RAM · 160 GB SSD', price: '~$48/شهر', role: 'Laravel API + Nginx + Queue' },
      { name: 'خادم الفصول', spec: 'DO General Purpose', detail: '4 vCPU · 8 GB RAM · 160 GB SSD', price: '~$48/شهر', role: 'PlugNMeet + BigBlueButton احتياطي' },
    ],
    services: [
      { name: 'DO Managed MySQL', price: '~$15/شهر', note: 'قاعدة بيانات مُدارة + backups تلقائية' },
      { name: 'DO Spaces (Object Storage)', price: '~$5/شهر', note: 'تخزين غير محدود للملفات' },
      { name: 'DO Managed Redis', price: '~$15/شهر', note: 'Cache وSession وQueue' },
      { name: 'Cloudflare Pro', price: '~$20/شهر', note: 'CDN + Firewall متقدم' },
    ],
    db: 'DigitalOcean Managed MySQL (HA)',
    notes: ['قاعدة بيانات مُدارة بنسخ احتياطية تلقائية وHA', 'يمكن إضافة Load Balancer ($12/شهر) عند الحاجة', 'Staging environment منفصل للاختبار'],
  },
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
const RATE_PER_HOUR = 350;
const RATE_USD_PER_HOUR = 7;

const TYPE_LABELS = {
  frontend: 'واجهة',
  backend: 'خلفية',
  fullstack: 'واجهة + خلفية',
  qa: 'جودة',
};
const TYPE_COLORS = {
  frontend: 'bg-blue-100 text-blue-600',
  backend: 'bg-green-100 text-green-700',
  fullstack: 'bg-violet-100 text-violet-700',
  qa: 'bg-amber-100 text-amber-700',
};

const INITIAL_FEATURES = [
  {
    id: 'F1', title: 'إعداد المشروع والبنية الأساسية', color: 'slate', selected: true,
    items: [
      { id: 'F1-1', name: 'إعداد المشروع (Vite, React, Tailwind, RTL)', hours: 2, type: 'frontend' },
      { id: 'F1-2', name: 'حالة التطبيق وطبقة API', hours: 4, type: 'frontend' },
      { id: 'F1-3', name: 'إعداد Laravel 13 + Sanctum + CORS', hours: 2, type: 'backend' },
      { id: 'F1-4', name: 'قاعدة البيانات — 11 نموذجاً و11 migration', hours: 2, type: 'backend' },
    ],
  },
  {
    id: 'F2', title: 'المصادقة — تسجيل ودخول وخروج', color: 'blue', selected: true,
    items: [
      { id: 'F2-1', name: 'صفحات تسجيل الدخول والتسجيل', hours: 3, type: 'frontend' },
      { id: 'F2-2', name: 'API المصادقة — تسجيل، دخول، خروج', hours: 3, type: 'backend' },
    ],
  },
  {
    id: 'F3', title: 'الصفحة الرئيسية والمكونات المشتركة', color: 'indigo', selected: true,
    items: [
      { id: 'F3-1', name: 'الصفحة الرئيسية — Hero، المقررات، الفئات، الشهادات', hours: 5, type: 'frontend' },
      { id: 'F3-2', name: 'المكونات المشتركة — Navbar، Footer، بطاقات', hours: 4, type: 'frontend' },
      { id: 'F3-3', name: 'API الفئات', hours: 2, type: 'backend' },
      { id: 'F3-4', name: 'API المدرسين', hours: 2, type: 'backend' },
      { id: 'F3-5', name: 'API الشهادات', hours: 1, type: 'backend' },
    ],
  },
  {
    id: 'F4', title: 'قائمة المقررات وتفاصيلها', color: 'violet', selected: true,
    items: [
      { id: 'F4-1', name: 'قائمة المقررات — بحث وفلترة', hours: 4, type: 'frontend' },
      { id: 'F4-2', name: 'صفحة تفاصيل المقرر — الدروس، المراجعات، التسجيل', hours: 5, type: 'frontend' },
      { id: 'F4-3', name: 'API المقررات — قائمة، تفاصيل، بحث', hours: 4, type: 'backend' },
    ],
  },
  {
    id: 'F5', title: 'مقرراتي وتقدم الدروس والمفضلة', color: 'emerald', selected: true,
    items: [
      { id: 'F5-1', name: 'صفحة مقرراتي — التقدم في الدروس', hours: 2, type: 'frontend' },
      { id: 'F5-2', name: 'API التسجيل', hours: 3, type: 'backend' },
      { id: 'F5-3', name: 'API قائمة المفضلة', hours: 2, type: 'backend' },
      { id: 'F5-4', name: 'API تقدم الدروس', hours: 2, type: 'backend' },
    ],
  },
  {
    id: 'F6', title: 'الدفع — Moyasar + كوبونات + فاتورة', color: 'green', selected: true,
    items: [
      { id: 'F6-1', name: 'صفحة الدفع — نموذج Moyasar', hours: 5, type: 'frontend' },
      { id: 'F6-2', name: 'صفحة نجاح الدفع', hours: 2, type: 'frontend' },
      { id: 'F6-3', name: 'صفحة فشل الدفع / إعادة المحاولة', hours: 2, type: 'frontend' },
      { id: 'F6-4', name: 'ربط Moyasar API', hours: 8, type: 'backend' },
      { id: 'F6-5', name: 'Webhook → تسجيل تلقائي للطالب', hours: 6, type: 'backend' },
      { id: 'F6-6', name: 'إيصال وفاتورة بريد إلكتروني تلقائية', hours: 5, type: 'backend' },
      { id: 'F6-7', name: 'API الكوبونات + ربطها عند الدفع', hours: 4, type: 'backend' },
    ],
  },
  {
    id: 'F7', title: 'لوحة المعلم — كاملة ومربوطة بالـ API', color: 'orange', selected: true,
    items: [
      { id: 'F7-1', name: 'إعداد المشروع + تخطيط Sidebar', hours: 2, type: 'frontend' },
      { id: 'F7-2', name: 'التخطيط — Sidebar، Header، موبايل', hours: 3, type: 'frontend' },
      { id: 'F7-3', name: 'تبويب النظرة العامة — KPIs، إجراءات سريعة', hours: 3, type: 'frontend' },
      { id: 'F7-4', name: 'تبويب المقررات — جدول وإضافة وحذف', hours: 3, type: 'frontend' },
      { id: 'F7-5', name: 'تبويب الطلاب — جدول بيانات التسجيل', hours: 2, type: 'frontend' },
      { id: 'F7-6', name: 'تبويب التحليلات — مخططات الإيرادات والتسجيل', hours: 4, type: 'frontend' },
      { id: 'F7-7', name: 'تبويب الإعدادات — نموذج الملف الشخصي', hours: 2, type: 'frontend' },
      { id: 'F7-8', name: 'نافذة إضافة مقرر — نموذج متعدد الحقول', hours: 3, type: 'frontend' },
      { id: 'F7-9', name: 'تدفق إضافة مقرر مع رفع الفيديو', hours: 5, type: 'frontend' },
      { id: 'F7-10', name: 'محرر الدروس والمحتوى', hours: 8, type: 'frontend' },
      { id: 'F7-11', name: 'تبويب الجلسات المباشرة (واجهة)', hours: 3, type: 'frontend' },
      { id: 'F7-12', name: 'ربط 5 تبويبات بالـ API الحقيقي', hours: 7, type: 'backend' },
      { id: 'F7-13', name: 'تبويب الأرباح والمدفوعات (API)', hours: 3, type: 'backend' },
    ],
  },
  {
    id: 'F8', title: 'الفصول المباشرة — PlugNMeet', color: 'sky', selected: true,
    items: [
      { id: 'F8-1', name: 'قائمة الجلسات القادمة للطالب', hours: 3, type: 'frontend' },
      { id: 'F8-2', name: 'صفحة دخول الفصل المباشر', hours: 5, type: 'frontend' },
      { id: 'F8-3', name: 'جدولة جلسة جديدة للمعلم', hours: 5, type: 'frontend' },
      { id: 'F8-4', name: 'تقويم الفصول المشترك', hours: 3, type: 'frontend' },
      { id: 'F8-5', name: 'نشر PlugNMeet على الخادم', hours: 5, type: 'backend' },
      { id: 'F8-6', name: 'Backend: جلسات، قاعدة بيانات، API', hours: 10, type: 'backend' },
      { id: 'F8-7', name: 'تسجيل الجلسات على التخزين السحابي', hours: 4, type: 'backend' },
      { id: 'F8-8', name: 'تتبع الحضور', hours: 3, type: 'backend' },
    ],
  },
  {
    id: 'F9a', title: 'أدمن — النظرة العامة والوصول', color: 'rose', selected: true,
    items: [
      { id: 'F9a-1', name: 'صلاحيات الأدمن — Middleware وحماية المسارات', hours: 2, type: 'backend' },
      { id: 'F9a-2', name: 'نظرة عامة — بطاقات KPI وأحدث المعاملات', hours: 4, type: 'fullstack' },
    ],
  },
  {
    id: 'F9b', title: 'أدمن — إدارة المستخدمين', color: 'rose', selected: true,
    items: [
      { id: 'F9b-1', name: 'جدول المستخدمين — بحث، تصفية، عرض الملف', hours: 3, type: 'fullstack' },
      { id: 'F9b-2', name: 'تعليق / تفعيل / حذف الحسابات', hours: 2, type: 'fullstack' },
    ],
  },
  {
    id: 'F9c', title: 'أدمن — إدارة المقررات', color: 'rose', selected: true,
    items: [
      { id: 'F9c-1', name: 'جدول المقررات مع بحث وتصفية', hours: 2, type: 'fullstack' },
      { id: 'F9c-2', name: 'قبول / رفض / حذف / تعديل المقررات', hours: 3, type: 'fullstack' },
    ],
  },
  {
    id: 'F9d', title: 'أدمن — الفئات والكوبونات', color: 'rose', selected: true,
    items: [
      { id: 'F9d-1', name: 'إدارة الفئات — إضافة، تعديل، حذف', hours: 2, type: 'fullstack' },
      { id: 'F9d-2', name: 'إنشاء وتعديل وتعطيل كوبونات الخصم', hours: 2, type: 'fullstack' },
    ],
  },
  {
    id: 'F9e', title: 'أدمن — الإيرادات والمدفوعات', color: 'rose', selected: true,
    items: [
      { id: 'F9e-1', name: 'مخطط الإيرادات الشهرية وتوزيع الدورات', hours: 3, type: 'fullstack' },
      { id: 'F9e-2', name: 'تفصيل الإيرادات وسجل المعاملات', hours: 2, type: 'fullstack' },
      { id: 'F9e-3', name: 'تصدير التقارير المالية', hours: 1, type: 'backend' },
    ],
  },
  {
    id: 'F9f', title: 'أدمن — الجلسات المباشرة', color: 'rose', selected: true,
    items: [
      { id: 'F9f-1', name: 'قائمة جميع الجلسات المجدولة والمنتهية', hours: 2, type: 'fullstack' },
    ],
  },
  {
    id: 'F10', title: 'ميزات الذكاء الاصطناعي', color: 'purple', selected: false,
    items: [
      { id: 'F10-1', name: 'مولّد اختبارات تلقائي من محتوى الدرس', hours: 10, type: 'fullstack' },
      { id: 'F10-2', name: 'توصيات مخصصة لكل طالب', hours: 12, type: 'backend' },
      { id: 'F10-3', name: 'Chatbot لكل مقرر', hours: 16, type: 'fullstack' },
      { id: 'F10-4', name: 'ملخصات الدروس التلقائية', hours: 6, type: 'backend' },
      { id: 'F10-5', name: 'نسخ الفيديو بـ Whisper AI', hours: 6, type: 'backend' },
    ],
  },
  {
    id: 'F11', title: 'الإشعارات والبريد الإلكتروني', color: 'amber', selected: true,
    items: [
      { id: 'F11-1', name: 'مركز الإشعارات داخل التطبيق', hours: 7, type: 'frontend' },
      { id: 'F11-2', name: 'إيميلات المعاملات — ترحيب، تسجيل، فاتورة', hours: 5, type: 'backend' },
      { id: 'F11-3', name: 'إشعارات Push للمتصفح', hours: 6, type: 'backend' },
    ],
  },
  {
    id: 'F12', title: 'النشر والبنية التحتية', color: 'slate', selected: true,
    items: [
      { id: 'F12-1', name: 'CI/CD pipeline — GitHub Actions', hours: 2, type: 'backend' },
      { id: 'F12-2', name: 'تخزين سحابي للملفات والفيديو', hours: 2, type: 'backend' },
      { id: 'F12-3', name: 'إعداد Cloudflare CDN', hours: 2, type: 'backend' },
      { id: 'F12-4', name: 'SSL والدومين وإعدادات DNS', hours: 1, type: 'backend' },
    ],
  },
  {
    id: 'QA', title: 'اختبار وضمان الجودة', color: 'rose', selected: true,
    items: [
      { id: 'QA-1', name: 'اختبار شامل لجميع تدفقات المستخدم', hours: 12, type: 'qa' },
      { id: 'QA-2', name: 'إصلاح الأخطاء من QA', hours: 12, type: 'qa' },
      { id: 'QA-3', name: 'مراجعة وصقل واجهة RTL العربية', hours: 6, type: 'qa' },
    ],
  },
];

const PAGES_OPTIONS = [
  { id: 'auth',          label: 'المصادقة — تسجيل ودخول',          features: ['F2'] },
  { id: 'home',          label: 'الصفحة الرئيسية',                  features: ['F3'] },
  { id: 'courses',       label: 'قائمة المقررات وتفاصيلها',         features: ['F4'] },
  { id: 'my-courses',    label: 'مقرراتي والتقدم',                   features: ['F5'] },
  { id: 'payment',       label: 'صفحة الدفع والكوبونات',             features: ['F6'] },
  { id: 'live',          label: 'الفصول المباشرة',                   features: ['F8'] },
  { id: 'notifications', label: 'الإشعارات والبريد الإلكتروني',      features: ['F11'] },
];

const DASHBOARDS_OPTIONS = [
  { id: 'instructor', label: 'لوحة المعلم',             features: ['F7'] },
  { id: 'ai',         label: 'ميزات الذكاء الاصطناعي',  features: ['F10'] },
];

const ADMIN_OPTIONS = [
  { id: 'admin-overview',  label: 'نظرة عامة + صلاحيات',   features: ['F9a'] },
  { id: 'admin-users',     label: 'إدارة المستخدمين',        features: ['F9b'] },
  { id: 'admin-courses',   label: 'إدارة المقررات',           features: ['F9c'] },
  { id: 'admin-cats',      label: 'الفئات والكوبونات',        features: ['F9d'] },
  { id: 'admin-revenue',   label: 'الإيرادات والمدفوعات',     features: ['F9e'] },
  { id: 'admin-sessions',  label: 'الجلسات المباشرة',         features: ['F9f'] },
];

const ALWAYS_VISIBLE = new Set(['F1', 'F12', 'QA']);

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

/* ─── MultiSelect ────────────────────────────────────────────── */
function MultiSelect({ label, icon, options, selected, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handle(e) { if (ref.current && !ref.current.contains(e.target)) setOpen(false); }
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, []);

  const allSelected = options.every(o => selected.includes(o.id));
  const toggle = (id) => onChange(selected.includes(id) ? selected.filter(s => s !== id) : [...selected, id]);
  const toggleAll = () => onChange(allSelected ? [] : options.map(o => o.id));

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(v => !v)}
        className={`w-full flex items-center justify-between gap-3 bg-white border-2 rounded-2xl px-4 py-3 text-right transition-all ${open ? 'border-[#4F46E5] shadow-md shadow-[#4F46E5]/10' : 'border-slate-200 hover:border-slate-300'}`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="flex-shrink-0 text-[#4F46E5]">{icon}</span>
          <div className="min-w-0">
            <div className="text-[10px] font-bold text-slate-400 leading-none mb-0.5">{label}</div>
            <div className="text-sm font-black text-slate-800 truncate">
              {selected.length === 0
                ? 'لم يتم الاختيار'
                : selected.length === options.length
                ? 'الكل محدد'
                : options.filter(o => selected.includes(o.id)).map(o => o.label).join('، ')}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={(e) => { e.stopPropagation(); toggleAll(); }}
            className={`text-[10px] font-black px-2 py-1 rounded-lg transition-all ${
              allSelected
                ? 'bg-[#4F46E5]/10 text-[#4F46E5] hover:bg-red-50 hover:text-red-500'
                : 'bg-slate-100 text-slate-500 hover:bg-[#4F46E5]/10 hover:text-[#4F46E5]'
            }`}
          >
            {allSelected ? 'إلغاء الكل' : 'تحديد الكل'}
          </button>
          <svg className={`w-4 h-4 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {open && (
        <div className="absolute top-full mt-2 w-full bg-white rounded-2xl border border-slate-100 shadow-2xl shadow-slate-200/60 z-50 overflow-hidden">
          <div className="px-3 py-2 border-b border-slate-50 flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400">{selected.length} من {options.length} محدد</span>
            <button onClick={toggleAll} className="text-xs font-black text-[#4F46E5] hover:text-[#4338CA] transition-colors">
              {allSelected ? 'إلغاء الكل' : 'تحديد الكل'}
            </button>
          </div>
          <div className="py-2 px-2 space-y-0.5">
            {options.map(opt => (
              <button
                key={opt.id}
                onClick={() => toggle(opt.id)}
                className="w-full flex items-center gap-3 text-right px-3 py-2.5 rounded-xl hover:bg-slate-50 transition-colors"
              >
                <span className={`w-4 h-4 rounded-md border-2 flex-shrink-0 flex items-center justify-center transition-all ${
                  selected.includes(opt.id) ? 'bg-[#4F46E5] border-[#4F46E5]' : 'border-slate-300'
                }`}>
                  {selected.includes(opt.id) && (
                    <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </span>
                <span className="text-sm font-bold text-slate-700">{opt.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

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
  const [features, setFeatures] = useState(() =>
    INITIAL_FEATURES.map(f => ({ ...f, items: f.items.map(i => ({ ...i })) }))
  );

  const [selectedPages, setSelectedPages] = useState(() => PAGES_OPTIONS.map(o => o.id));
  const [selectedDashboards, setSelectedDashboards] = useState(() =>
    DASHBOARDS_OPTIONS.filter(o => o.id !== 'ai').map(o => o.id)
  );
  const [selectedAdmin, setSelectedAdmin] = useState(() => ADMIN_OPTIONS.map(o => o.id));

  const toggleFeature = (id) =>
    setFeatures(prev => prev.map(f => f.id === id ? { ...f, selected: !f.selected } : f));

  const updateHours = (featureId, itemId, val) =>
    setFeatures(prev => prev.map(f =>
      f.id === featureId
        ? { ...f, items: f.items.map(i => i.id === itemId ? { ...i, hours: Math.max(0, Number(val) || 0) } : i) }
        : f
    ));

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
            <div className="mb-6">
              <h3 className="text-xl font-black text-slate-900 mb-6 text-center">خطة الاستضافة المقترحة حسب مرحلة النمو</h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {STAGES.map((s, i) => {
                  const accent = i === 0 ? '#4F46E5' : i === 1 ? '#7C3AED' : '#9333EA';
                  const accentBg = i === 0 ? 'bg-[#4F46E5]' : i === 1 ? 'bg-violet-600' : 'bg-purple-600';
                  const accentText = i === 0 ? 'text-[#4F46E5]' : i === 1 ? 'text-violet-600' : 'text-purple-600';
                  const accentBorder = i === 0 ? 'border-[#4F46E5]' : i === 1 ? 'border-violet-300' : 'border-purple-300';
                  const accentLight = i === 0 ? 'bg-[#4F46E5]/8' : i === 1 ? 'bg-violet-50' : 'bg-purple-50';
                  return (
                    <div key={s.label} className={`bg-white rounded-3xl border-2 ${i === 0 ? 'border-[#4F46E5] shadow-xl shadow-[#4F46E5]/10' : 'border-slate-100 shadow-md'} overflow-hidden`}>
                      {/* Header */}
                      {i === 0 && (
                        <div className="bg-gradient-to-l from-[#4F46E5] to-[#6366F1] text-white text-xs font-black text-center py-2 tracking-wide">
                          ★ ابدأ هنا — الإعداد المثالي للإطلاق
                        </div>
                      )}
                      <div className={`${accentLight} border-b ${accentBorder} p-5`}>
                        <div className={`text-[10px] font-black ${accentText} mb-1`}>المرحلة {i + 1}</div>
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-xl font-black text-slate-900">{s.label}</div>
                            <div className="text-xs text-slate-500 font-medium mt-0.5">{s.students} طالب</div>
                          </div>
                          <div className="text-right">
                            <div className={`text-2xl font-black ${accentText}`}>{s.cost}</div>
                            <div className="text-[10px] text-slate-400 font-medium">/شهر</div>
                          </div>
                        </div>
                      </div>

                      <div className="p-5 space-y-5">
                        {/* Servers */}
                        <div>
                          <div className="text-[10px] font-black text-slate-400 uppercase mb-2">الخوادم</div>
                          <div className="space-y-2">
                            {s.servers.map(srv => (
                              <div key={srv.name} className="bg-slate-50 rounded-2xl p-3">
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-xs font-black text-slate-800">{srv.name}</span>
                                  <span className={`text-[10px] font-black ${accentText}`}>{srv.price}</span>
                                </div>
                                <div className="text-[10px] font-bold text-slate-500">{srv.spec} — {srv.detail}</div>
                                <div className={`text-[10px] font-bold ${accentText} mt-0.5`}>{srv.role}</div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Database */}
                        <div>
                          <div className="text-[10px] font-black text-slate-400 uppercase mb-2">قاعدة البيانات</div>
                          <div className="bg-slate-50 rounded-xl px-3 py-2 text-[11px] font-bold text-slate-700">{s.db}</div>
                        </div>

                        {/* Services */}
                        <div>
                          <div className="text-[10px] font-black text-slate-400 uppercase mb-2">الخدمات الإضافية</div>
                          <div className="space-y-1.5">
                            {s.services.map(svc => (
                              <div key={svc.name} className="flex items-start justify-between gap-2">
                                <div>
                                  <span className="text-[11px] font-bold text-slate-700">{svc.name}</span>
                                  <span className="text-[10px] text-slate-400 font-medium"> — {svc.note}</span>
                                </div>
                                <span className={`text-[10px] font-black ${accentText} flex-shrink-0`}>{svc.price}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Notes */}
                        <div className={`${accentLight} rounded-2xl p-3 space-y-1.5`}>
                          {s.notes.map(n => (
                            <div key={n} className="flex items-start gap-1.5">
                              <span className={`${accentText} mt-0.5 flex-shrink-0`}><CheckIcon /></span>
                              <span className="text-[10px] text-slate-600 font-medium">{n}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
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
        {activeTab === 'estimation' && (() => {
          const visibleIds = new Set([
            ...ALWAYS_VISIBLE,
            ...PAGES_OPTIONS.filter(o => selectedPages.includes(o.id)).flatMap(o => o.features),
            ...DASHBOARDS_OPTIONS.filter(o => selectedDashboards.includes(o.id)).flatMap(o => o.features),
            ...ADMIN_OPTIONS.filter(o => selectedAdmin.includes(o.id)).flatMap(o => o.features),
          ]);
          const visibleFeatures = features.filter(f => visibleIds.has(f.id));
          const totalHours = visibleFeatures.filter(f => f.selected).reduce((acc, f) => acc + f.items.reduce((a, i) => a + i.hours, 0), 0);
          const totalEGP = totalHours * RATE_PER_HOUR;
          const totalUSD = totalHours * RATE_USD_PER_HOUR;
          const selectedCount = visibleFeatures.filter(f => f.selected).length;
          return (
          <div>
            <SectionHeader
              icon={<DocIcon />}
              title="تقدير التكلفة"
              subtitle="اختر الميزات وعدّل الساعات"
              gradient="bg-gradient-to-l from-amber-500 to-orange-500"
            />

            {/* Pricing basis */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {[
                { label: 'ملف المطور', value: 'Mid-Senior Laravel + React' },
                { label: 'السعر بالساعة', value: '350 ج.م (~$7)', highlight: true },
                { label: 'سعر الصرف', value: '1 USD = 50 ج.م' },
                { label: 'طريقة التقدير', value: 'يدوي + مساعدة AI' },
              ].map(p => (
                <div key={p.label} className={`rounded-2xl p-4 ${p.highlight ? 'bg-[#4F46E5] text-white' : 'bg-white border border-slate-100 shadow-sm'}`}>
                  <div className={`text-[10px] font-bold mb-1 ${p.highlight ? 'text-white/70' : 'text-slate-400'}`}>{p.label}</div>
                  <div className={`text-sm font-black leading-tight ${p.highlight ? 'text-white' : 'text-slate-800'}`}>{p.value}</div>
                </div>
              ))}
            </div>

            {/* Live total banner */}
            <div className="bg-gradient-to-l from-[#1F2937] to-[#374151] rounded-3xl p-6 mb-8 text-white flex flex-wrap items-center justify-between gap-6 transition-all">
              <div>
                <div className="text-sm font-bold opacity-60 mb-1">إجمالي الميزات المحددة ({selectedCount} من {features.length})</div>
                <div className="text-4xl font-black tabular-nums">{totalEGP.toLocaleString()} ج.م</div>
                <div className="text-[#F5C754] font-black text-xl tabular-nums">${totalUSD.toLocaleString()} USD</div>
              </div>
              <div className="flex gap-6">
                <div className="text-center">
                  <div className="text-3xl font-black tabular-nums">{totalHours}</div>
                  <div className="text-xs font-bold opacity-60">ساعة عمل</div>
                </div>
                <div className="w-px bg-white/20" />
                <div className="text-center">
                  <div className="text-xl font-black text-slate-300 tabular-nums">{selectedCount}</div>
                  <div className="text-xs font-bold opacity-60">ميزة محددة</div>
                </div>
                <div className="w-px bg-white/20" />
                <div className="text-center">
                  <div className="text-sm font-black text-[#F5C754]">350 ج.م/h</div>
                  <div className="text-xs font-bold opacity-60">سعر الساعة</div>
                </div>
              </div>
            </div>

            {/* Page / Dashboard selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <MultiSelect
                label="الصفحات — تطبيق الطالب"
                icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
                options={PAGES_OPTIONS}
                selected={selectedPages}
                onChange={setSelectedPages}
              />
              <MultiSelect
                label="اللوحات — المعلم والذكاء الاصطناعي"
                icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h4a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM14 12a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1v-7z" /></svg>}
                options={DASHBOARDS_OPTIONS}
                selected={selectedDashboards}
                onChange={setSelectedDashboards}
              />
              <MultiSelect
                label="لوحة الأدمن — الميزات"
                icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>}
                options={ADMIN_OPTIONS}
                selected={selectedAdmin}
                onChange={setSelectedAdmin}
              />
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-3 mb-6">
              {Object.entries(TYPE_LABELS).map(([type, label]) => (
                <span key={type} className={`text-xs font-bold px-3 py-1.5 rounded-full ${TYPE_COLORS[type]}`}>{label}</span>
              ))}
              <span className="text-xs font-bold text-slate-400 self-center">— اضغط على الميزة لتفعيلها أو تعطيلها · اضغط على الساعات لتعديلها</span>
            </div>

            {/* Feature cards grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
              {visibleFeatures.map(f => {
                const c = COLOR_MAP[f.color] || COLOR_MAP.slate;
                const fHours = f.items.reduce((a, i) => a + i.hours, 0);
                const fEGP = fHours * RATE_PER_HOUR;
                const fUSD = fHours * RATE_USD_PER_HOUR;
                return (
                  <div
                    key={f.id}
                    className={`bg-white rounded-3xl border-2 overflow-hidden transition-all duration-200 ${
                      f.selected ? `${c.border} shadow-md` : 'border-slate-100 shadow-sm opacity-55'
                    }`}
                  >
                    {/* Card header — click to toggle */}
                    <button
                      onClick={() => toggleFeature(f.id)}
                      className={`w-full text-right p-4 border-b flex items-center justify-between gap-3 transition-colors ${
                        f.selected ? `${c.light} ${c.border}` : 'bg-slate-50 border-slate-100'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {/* Checkbox */}
                        <span className={`w-5 h-5 rounded-md border-2 flex-shrink-0 flex items-center justify-center transition-all ${
                          f.selected ? `${c.bg} border-transparent` : 'border-slate-300 bg-white'
                        }`}>
                          {f.selected && (
                            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </span>
                        <div className="text-right">
                          <div className={`text-[10px] font-black ${f.selected ? c.text : 'text-slate-400'}`}>{f.id}</div>
                          <div className="font-black text-slate-900 text-sm leading-tight">{f.title}</div>
                        </div>
                      </div>
                      <div className="text-left flex-shrink-0">
                        <div className={`text-base font-black tabular-nums ${f.selected ? c.text : 'text-slate-400'}`}>{fHours}h</div>
                        <div className="text-[10px] text-slate-400 font-medium tabular-nums">{fEGP.toLocaleString()} ج.م</div>
                      </div>
                    </button>

                    {/* Items list */}
                    <div className="p-4 space-y-2.5">
                      {f.items.map(item => (
                        <div key={item.id} className="flex items-center gap-2">
                          <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-md flex-shrink-0 whitespace-nowrap ${TYPE_COLORS[item.type]}`}>
                            {TYPE_LABELS[item.type]}
                          </span>
                          <span className="text-[11px] text-slate-600 font-medium flex-1 leading-tight">{item.name}</span>
                          <div className="flex items-center gap-1 flex-shrink-0">
                            <input
                              type="number"
                              min="0"
                              value={item.hours}
                              disabled={!f.selected}
                              onChange={e => updateHours(f.id, item.id, e.target.value)}
                              className={`w-14 text-center text-xs font-black border-2 rounded-xl py-1 focus:outline-none transition-colors ${
                                f.selected
                                  ? `${c.border} ${c.text} focus:ring-2 focus:ring-[#4F46E5]/20`
                                  : 'border-slate-100 text-slate-300 bg-slate-50'
                              }`}
                            />
                            <span className="text-[10px] text-slate-400 font-bold">h</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Card footer subtotal */}
                    {f.selected && (
                      <div className={`${c.light} border-t ${c.border} px-4 py-2 flex justify-between items-center`}>
                        <span className={`text-[10px] font-black ${c.text}`}>{fHours} ساعة</span>
                        <span className={`text-[10px] font-black ${c.text} tabular-nums`}>{fEGP.toLocaleString()} ج.م · ${fUSD}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Summary table — only selected features */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-md overflow-hidden mb-10">
              <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-black text-slate-900 text-lg">ملخص الميزات المحددة</h3>
                <span className="text-xs font-bold text-slate-400">{selectedCount} ميزة · {totalHours} ساعة</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      <th className="text-right px-5 py-3 text-xs font-black text-slate-400">الميزة</th>
                      <th className="text-center px-4 py-3 text-xs font-black text-slate-400">الساعات</th>
                      <th className="text-center px-4 py-3 text-xs font-black text-slate-400">بالجنيه</th>
                      <th className="text-center px-4 py-3 text-xs font-black text-slate-400">بالدولار</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {visibleFeatures.filter(f => f.selected).map(f => {
                      const c = COLOR_MAP[f.color] || COLOR_MAP.slate;
                      const fh = f.items.reduce((a, i) => a + i.hours, 0);
                      return (
                        <tr key={f.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-5 py-3">
                            <div className="flex items-center gap-2">
                              <span className={`w-6 h-6 ${c.bg} rounded-lg flex items-center justify-center text-white text-[9px] font-black flex-shrink-0`}>{f.id}</span>
                              <span className="font-bold text-slate-800 text-sm">{f.title}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-center font-black text-slate-700 tabular-nums">{fh}h</td>
                          <td className="px-4 py-3 text-center font-bold text-slate-600 tabular-nums">{(fh * RATE_PER_HOUR).toLocaleString()}</td>
                          <td className="px-4 py-3 text-center font-bold text-slate-600 tabular-nums">${fh * RATE_USD_PER_HOUR}</td>
                        </tr>
                      );
                    })}
                    <tr className="bg-[#4F46E5]/5 border-t-2 border-[#4F46E5]/20">
                      <td className="px-5 py-4"><span className="font-black text-[#4F46E5]">الإجمالي</span></td>
                      <td className="px-4 py-4 text-center font-black text-[#4F46E5] text-lg tabular-nums">{totalHours}h</td>
                      <td className="px-4 py-4 text-center font-black text-[#4F46E5] tabular-nums">{totalEGP.toLocaleString()}</td>
                      <td className="px-4 py-4 text-center font-black text-[#4F46E5] tabular-nums">${totalUSD}</td>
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
          );
        })()}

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
