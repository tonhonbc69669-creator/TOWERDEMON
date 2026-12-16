# Demon Tower

เกมเว็บผจญภัยปีนหอคอย รองรับ PWA, Firebase Google Login และ Firestore cloud save

## เปิดใช้งานจากเครื่อง

เปิดโฟลเดอร์ด้วย VS Code จากนั้นรัน local server:

```powershell
python -m http.server 4173
```

เปิด `http://localhost:4173/index.html`

## Deploy ผ่าน GitHub Pages

1. สร้าง repository บน GitHub
2. Push โค้ดบน branch `main`
3. เปิด `Settings > Pages`
4. ตั้ง Source เป็น `GitHub Actions`
5. Workflow ใน `.github/workflows/pages.yml` จะ deploy หน้าเกมอัตโนมัติ

## Firebase

ระบบ Google Login และ cloud save ใช้ Firebase Authentication และ Firestore

- กฎ Firestore อยู่ใน `firestore.rules`
- ต้องเปิด Google provider ใน Firebase Authentication
- ต้องเพิ่มโดเมนเว็บไซต์ใน Authorized domains
- `index.html` ต้องมี Firebase Web App config ที่ถูกต้อง

## ไฟล์หลัก

- `index.html` - เกมและตรรกะหลักทั้งหมด
- `manifest.json` - PWA metadata
- `sw.js` - service worker
- `privacy.html` - นโยบายความเป็นส่วนตัว
- `icons/` - ไอคอน PWA
- `music/` - เพลงประกอบ
