/* ================= كل الإعدادات القابلة للتغيير هنا ================= */

// مشترك: الفورمز والتتبّع
export const SHARED = {
  web3formsKey: '',            // مفتاح Web3Forms — فاضي = الفورم ما يبعتش إيميل (بيكمّل واتساب/نسخ)
  gtagId: '',                  // مثال 'AW-1234567890' — فاضي = مفيش تتبّع
  conversions: { form: '', whatsapp: '', call: '' }  // labels بتاعة تحويلات جوجل أدز
};

// الصفحة الرئيسية
export const SITE_CONFIG = {
  whatsapp: '201000000000',   // ⚠ رقم مؤقت — غيّره برقم الواتساب الحقيقي (دولي من غير +)
  phones: ['+20 100 000 0000'], // ⚠ رقم مؤقت — الأرقام اللي تظهر في التواصل
  email: '',               // إيميل يظهر في قسم التواصل
  leadsTool: '/leads'          // صفحة «الليد بكام؟»
};

// صفحة «الليد بكام؟»
export const LEADS_CONFIG = {
  // شرائح سعر الوحدة (ج.م) → مدى سعر الليد [من، إلى] لكل منصة
  // جوجل: أقل حاجة 900 · ميتا: من 150 لـ 560 (توزيع المدى على الشرايح تقديري — عدّله)
  tiers: [
    { label: 'أقل من 5 مليون',   max: 5e6,      google: [900, 1500],  meta: [150, 260] },
    { label: '5 – 10 مليون',     max: 10e6,     google: [1100, 1900], meta: [220, 360] },
    { label: '10 – 20 مليون',    max: 20e6,     google: [1400, 2400], meta: [300, 460] },
    { label: 'أكتر من 20 مليون', max: Infinity, google: [1600, 2840], meta: [380, 560] }
  ],
  googleShareBase: 0.60,        // نسبة جوجل المبدئية
  highPriceThreshold: 10e6,     // فوق السعر ده
  highPriceBonus: 0.10,         // تزيد نسبة جوجل
  coastArea: 'الساحل الشمالي',  // في المنطقة دي
  coastPenalty: 0.10,           // تقل نسبة جوجل
  conv: { google: [0.02, 0.04], meta: [0.01, 0.01] }, // معدل تحويل الليد لبيعة [من، إلى]
  commission: 0.025,            // العمولة على سعر الوحدة
  roiMin: 6, roiMax: 120,       // عائد يدي درجة 0 و 100 (لوغاريتمي)
  round: { lead: 10, deal: 1000 },
  verdicts: [
    { min: 60, label: 'ابدأ فورًا',    tone: 'go' },
    { min: 35, label: 'مناسب',         tone: 'ok' },
    { min: 15, label: 'بحذر',          tone: 'warn' },
    { min: 0,  label: 'مش مجدي حاليًا', tone: 'no' }
  ],
  // أكبر 20 مطور — بيظهروا في الشريط فوق ومشاريعهم الأول (بالترتيب ده). الأسماء لازم تطابق عمود developer
  topDevelopers: ['Emaar Misr','Sodic','Palm Hills','Mountain View','Ora Developers','Madinet Masr','Tatweer Misr','Hyde Park Developments','La Vista Developments','Misr Italia','Al Ahly Sabbour Developments','Orascom Development','MARAKEZ','Madaar','MODON Ras El Hekma','Qatari Diar','City Edge','G Developments','Dorra Group','Waterway Developments'],
  brand: 'One Click',
  whatsapp: '201000000000'      // ⚠ رقم مؤقت — رقم واتساب دولي من غير +. لو فاضي، زرار الواتساب يفتح فورم الطلب
};
