<div align="center">

# 🚕 Taxi Fare Calculator

### Mobile Application Development — MIDTERM Project

**คำนวณค่าโดยสารแท็กซี่ในกรุงเทพมหานคร**

[![Expo](https://img.shields.io/badge/Expo-SDK%2054-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React%20Native-0.81-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Expo Router](https://img.shields.io/badge/Expo%20Router-6.0-000020?style=for-the-badge&logo=expo&logoColor=white)](https://docs.expo.dev/router/introduction/)

</div>

---

## 👤 ผู้พัฒนา

| | |
|---|---|
| **ชื่อ-นามสกุล** | ชนาธิป จุ้ยเจิม (Chanathip Chueycherm) |
| **รหัสนักศึกษา** | `6852D10005` |
| **โปรเจ็กต์** | MIDTERM — Taxi Fare Calculator |

---

## 📱 หน้าตาแอปพลิเคชัน

<div align="center">

<table>
  <tr>
    <td align="center"><b>หน้า Splash Screen</b></td>
    <td align="center"><b>หน้าคำนวณค่าโดยสาร</b></td>
  </tr>
  <tr>
    <td><img width="300" alt="Splash Screen" src="https://github.com/user-attachments/assets/18c6ae5b-e988-4dd0-9417-6cb7e9ff86c8" /></td>
    <td><img width="300" alt="Calculator Screen" src="https://github.com/user-attachments/assets/09ee26a9-d66e-431c-b430-bb17396ef02e" /></td>
  </tr>
</table>

</div>

---

## 🎬 Demo

<div align="center">

<video src="https://github.com/user-attachments/assets/0576e130-a2d7-48c0-ad8f-e3bd5f197b92" controls width="320"></video>

</div>

---

## ✨ ฟีเจอร์

- 🚖 หน้า **Splash Screen** พร้อมโลโก้แท็กซี่และข้อมูลผู้พัฒนา
- 🧮 คำนวณค่าโดยสารตามอัตรามิเตอร์ของแท็กซี่ในกรุงเทพ
- ⏱️ คิดค่ารถติดเพิ่มเติมตามจำนวนนาที
- ✅ **Validate UI** ตรวจสอบข้อมูลก่อนคำนวณ (กรอกครบ / เป็นตัวเลข / ค่ามากกว่า 0)
- 🔄 ปุ่ม **ยกเลิก** เคลียร์ค่าทั้งหมดกลับสู่สถานะเริ่มต้น
- 🎨 UI สวยงามตามแบบ Mockup

---

## 💰 สูตรการคำนวณค่าโดยสาร

| ระยะทาง | อัตราค่าโดยสาร |
|---|---|
| กิโลเมตรแรก | **35.00** บาท |
| กม. ที่ 2 – 10 | กม. ละ **6.50** บาท |
| กม. ที่ 11 – 20 | กม. ละ **7.00** บาท |
| กม. ที่ 21 – 40 | กม. ละ **8.00** บาท |
| กม. ที่ 41 – 60 | กม. ละ **8.50** บาท |
| กม. ที่ 61 – 80 | กม. ละ **9.00** บาท |
| กม. ที่ 81 ขึ้นไป | กม. ละ **10.50** บาท |
| **รถติด** | นาทีละ **3.00** บาท |

---

## 🛠️ เทคโนโลยีที่ใช้

- **Expo SDK 54** — Universal React Native framework
- **React Native 0.81** — Mobile UI framework
- **Expo Router 6** — File-based routing
- **TypeScript** — Type-safe development
- **react-native-safe-area-context** — Safe area handling

---

## 📂 โครงสร้างโปรเจ็กต์

```
rn-6852d10005-app/
├── assets/
│   └── icon/
│       ├── taxi.png          # รูปไอคอนแท็กซี่
│       └── profile.jpg       # รูปโปรไฟล์ผู้พัฒนา
├── src/
│   └── app/
│       ├── _layout.tsx       # Root layout (Expo Router)
│       ├── index.tsx         # Splash Screen
│       └── taxi_fare.tsx     # หน้าคำนวณค่าโดยสาร
├── app.json
├── package.json
└── tsconfig.json
```

---

## 🚀 วิธีติดตั้งและรัน

### 1. ติดตั้ง dependencies
```bash
npm install
```

### 2. เริ่มต้น development server
```bash
npx expo start
```

### 3. เปิดแอปบนอุปกรณ์
- 📱 **มือถือ**: สแกน QR Code ด้วยแอป **Expo Go** (SDK 54)
- 🌐 **เว็บ**: กด `w` ใน terminal
- 🤖 **Android Emulator**: กด `a`
- 🍏 **iOS Simulator**: กด `i`

---

<div align="center">

Made with ❤️ by **Chanathip Chueycherm** — `6852D10005`

</div>

