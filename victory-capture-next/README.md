# Victory Capture — Next.js (App Router)

Modern, responsive photography site with booking email via Nodemailer.

## Local Dev
```bash
npm install
npm run dev
```

## Configure Email (Vercel or local .env)
Set these environment variables:
```env
SMTP_HOST=your_smtp_host
SMTP_PORT=465
SMTP_USER=your_username_or_email
SMTP_PASS=your_app_password_or_smtp_password
FROM_EMAIL="Victory Capture <no-reply@yourdomain.com>"
TO_EMAIL=you@yourdomain.com
```

## Deploy on Vercel
- Import this project (Git) **or** go to vercel.com/new and upload the folder
- Add the env vars in Project Settings → Environment Variables
- Deploy
