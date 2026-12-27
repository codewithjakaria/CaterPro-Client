# CaterPro Client

CaterPro-এর Next.js client application।

## Local development

Node.js 20.9 বা নতুন version ব্যবহার করুন।

```bash
npm ci
npm run dev
```

Browser-এ http://localhost:3000 খুলুন।

## অন্যান্য command

```bash
npm run lint
npm run build
npm start
```

পরবর্তী কাজের পরিকল্পনা [CLIENT-ROADMAP-BN.md](./CLIENT-ROADMAP-BN.md)-এ আছে।

## API connection

Local development-এ `.env.local.example` দেখে `.env.local` তৈরি করুন।

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Backend চালু থাকলে homepage-এ server connection status দেখা যাবে। Backend বন্ধ থাকলে আবার চেষ্টা করার button থাকবে।

Vercel deployment-এ `NEXT_PUBLIC_API_URL`-এর value হবে deployed backend-এর URL। Environment variable বদলালে নতুন deployment দিন।
