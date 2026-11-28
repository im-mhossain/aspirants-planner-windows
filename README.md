# Aspirant's Planner — Windows (.exe)

Android অ্যাপের `index.html` কে Electron দিয়ে Windows অ্যাপে মোড়ানো হয়েছে।

## .exe বানানোর দুটি উপায়

### উপায় ১: GitHub Actions (কিছু install লাগবে না)
1. GitHub-এ নতুন একটা repo বানান, এই ফোল্ডারের সব ফাইল (`.github` সহ) push করুন।
2. repo-র **Actions** ট্যাবে **Build Windows EXE** → **Run workflow**।
3. ৩-৫ মিনিট পর run-এর নিচে **Artifacts → planner-windows-exe** ডাউনলোড করুন।

### উপায় ২: নিজের Windows পিসিতে
1. https://nodejs.org থেকে Node.js (LTS) install করুন।
2. `build.bat` এ ডাবল ক্লিক করুন।
3. `dist` ফোল্ডারে পাবেন:
   - `AspirantsPlanner-1.0.0-portable.exe` — install ছাড়াই চলে (একক .exe)
   - `AspirantsPlanner-Setup-1.0.0.exe` — installer (Desktop shortcut সহ)

## অ্যাপ আপডেট করলে
Android প্রজেক্টের নতুন `index.html` দিয়ে `app/index.html` replace করে আবার build দিন।

## নোট
- Google Sign-In শুধু Android-এ নেটিভভাবে চলে; Windows-এ অ্যাপের নিজস্ব লগইন ব্যবহার হবে।
- সেভ করা ডেটা (localStorage) প্রতিটি পিসিতে আলাদা থাকে; Android থেকে ডেটা আনতে অ্যাপের Backup/Restore ব্যবহার করুন।
- প্রিন্ট / PDF: অ্যাপের Print বাটন Windows print dialog খোলে ("Microsoft Print to PDF" বেছে নিন)।
- F11 = ফুলস্ক্রিন, F12 = DevTools।
