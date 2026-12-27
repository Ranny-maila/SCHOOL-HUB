# SchoolHub

Responsive, installable front-end starter for a national multi-school platform.

## Included
- Demo role navigation: Super Admin, Regional Admin, District Admin, School Admin, Teacher, Parent and Student.
- School directory and school registration form.
- Parent sample portal: results, attendance and announcements.
- Teacher workspace and exam draft builder.
- AI Exam Generator demonstration with mandatory teacher review.
- SchoolHub AI / AI Tutor interface (demo response only).
- PWA manifest and service worker.
- Supabase starter schema and AI Edge Function example.

## Important
This is a functional front-end prototype, not a finished production system. Browser screens currently use sample data; authentication, database persistence, verified parent-child links, file storage, notifications, real AI, audit logs and security policies still need implementation and testing before real student data is used.

The `TZ` mark is a placeholder for the national emblem. Replace it only with an approved official asset after confirming permission. SchoolHub is not represented as endorsed or approved by TAMISEMI or the Government of Tanzania.

## Run
1. Extract the ZIP and open the folder in VS Code.
2. Open `index.html` with VS Code Live Server.
3. Change Demo role from the sidebar to inspect each role.
4. No npm install/build step is required.

## Push to GitHub
If you already cloned your GitHub repository, copy these files into that cloned folder, then run:
```bash
git add .
git commit -m "Add SchoolHub starter project"
git push
```
If this is a new local folder with an empty remote repository:
```bash
git init
git add .
git commit -m "Initial SchoolHub project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

## Supabase
Review `supabase/migrations/001_schoolhub_schema.sql` in the Supabase SQL Editor before running it. It is a starter schema with restrictive RLS enabled; add narrowly-scoped policies only after defining and testing role authorization. Never expose a service-role key or AI provider key in frontend code.

Deploy `supabase/functions/schoolhub-ai` only after adding authentication, authorization, rate limiting, validation and privacy protections. Set provider credentials as Supabase secrets.
