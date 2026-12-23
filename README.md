# CST303 — AI Study Hub (دليل زياد التمساح)

موقع شرح تفاعلي بالكامل لمادة **الذكاء الاصطناعي (CST303)** — د. محمد رمضان، جامعة حلوان التكنولوجية الدولية (2026/2027).  
مكتوب بأسلوب طالب لطالب بالعامية المصرية، ومغطي المحاضرات المرفقة بالكامل: **Lecture 1, 2, 4, 5, 7, 8**.

## تشغيل محلياً
```bash
npm install
npm run dev
```

## رفع الموقع على GitHub Pages
الموقع مجهز بالكامل للرفع كـ Static Site على GitHub Pages (`base: './'` + Hash routing):
1. ارفع الملفات على Repository جديد على GitHub (فرع `main`).
2. ادخل على **Settings → Pages**.
3. في خانة **Source** اختار **GitHub Actions**.
4. الـ Workflow الموجود في `.github/workflows/deploy.yml` هيبني ويرفع الموقع تلقائياً.

إعداد: **ZEYAD ELTMSAH**
