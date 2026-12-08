# one click — الموقع + «الليد بكام؟»

Next.js 16 · React 19 · TypeScript · Static (○)

| الصفحة | المسار |
|---|---|
| موقع الإيجنسي | `/` |
| الليد بكام؟ | `/leads` |

## كل الإعدادات في ملف واحد: `lib/config.ts`
- `SHARED.web3formsKey`: مفتاح Web3Forms. لو حطيته، كل فورم بيبعت إيميل بالإضافة للواتساب.
- `SHARED.gtagId` و`SHARED.conversions`: تاج Google Ads وlabels التحويلات (form / whatsapp / call).
- `SITE_CONFIG.whatsapp` و`phones` و`email`: **الرقم الحالي مؤقت، غيّره.**
- `LEADS_CONFIG`: أسعار الليد لكل شريحة، ومعدلات التحويل، والعمولة، والأحكام، وأكبر 20 مطور.

## البيانات والصور
- `lib/projects.json`: مشروعات «الليد بكام؟» (منقولة من ملف الـ CSV زي ما هي).
- `lib/shots.json` + `public/shots/`: سكرينات صفحات المشروعات (3 لكل صفحة).
- `lib/logos.json` + `public/logos/`: لوجوهات المطورين.

## التشغيل والنشر
```
npm install
npm run dev      # محلي
npm run build    # لازم يطلع / و /leads Static (○)
```
النشر: ارفع الفولدر على GitHub، وبعدين اعمله Import في Vercel. مش محتاج أي إعدادات إضافية.
