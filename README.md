# Nagy Portfolio — Dashboard Setup

## الملفات الجديدة اللي اتضافت

```
portfolio/
├── lib/
│   └── github.js              ← GitHub API helper
├── pages/
│   └── api/
│       ├── data.js            ← GET/PUT full data
│       └── projects/
│           ├── index.js       ← GET all / POST new project
│           └── [id].js        ← PUT edit / DELETE project
├── public/
│   └── dashboard.html         ← الداشبورد الجديد
├── .env.example               ← نموذج الـ environment variables
├── .gitignore                 ← بيخفي .env.local من GitHub
├── next.config.js
└── package.json
```

---

## خطوات الإعداد

### 1. اعمل GitHub Token جديد
- روح: github.com → Settings → Developer Settings → Personal Access Tokens → Tokens (classic)
- اضغط **Generate new token**
- اديله صلاحية: `repo` ✅
- احتفظ بالـ token

### 2. اعمل ملف `.env.local` في الفولدر
```
GITHUB_TOKEN=ghp_xxxxxxxxxxxxxxxxxxxx
GITHUB_OWNER=your_github_username
GITHUB_REPO=your_repo_name
GITHUB_BRANCH=main
```

### 3. شغّل المشروع محلياً
```bash
npm install
npm run dev
```

افتح: http://localhost:3000/dashboard.html

### 4. ارفع على GitHub
```bash
git add .
git commit -m "add dashboard with API"
git push
```

### 5. اضبط Vercel Environment Variables
في Vercel Dashboard → Settings → Environment Variables:
```
GITHUB_TOKEN = ghp_xxxxxxxxxxxxxxxxxxxx
GITHUB_OWNER = your_github_username
GITHUB_REPO  = your_repo_name
GITHUB_BRANCH = main
```

---

## بعد الإعداد — الداشبورد هيكون على

```
https://your-site.vercel.app/dashboard.html
```

أي تعديل → يتحفظ في GitHub → Vercel يعمل redeploy تلقائياً ✅
