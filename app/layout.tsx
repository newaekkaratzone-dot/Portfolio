import type { Metadata } from "next";
// 1. นำเข้าฟอนต์ Noto Sans Thai (สไตล์คล้าย Apple ที่สุด อ่านง่าย คลีน)
import { Noto_Sans_Thai } from "next/font/google";
import "./globals.css";

// 2. ตั้งค่าฟอนต์
const notoSansThai = Noto_Sans_Thai({ 
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"], // โหลดน้ำหนักเส้นตั้งแต่ บาง ไปจนถึง หนา
  display: "swap", // ให้เว็บแสดงผลทันทีไม่ต้องรอฟอนต์โหลดเสร็จ
});

export const metadata: Metadata = {
  title: "Aekkarat Jaichana | Portfolio",
  description: "Portfolio ของนักพัฒนาที่พร้อมเปลี่ยนไอเดียให้เป็นระบบที่ใช้งานได้จริง",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className="scroll-smooth">
      {/* 3. สั่งให้ทั้งเว็บ <body> ใช้ฟอนต์นี้เป็นหลัก */}
      <body className={`${notoSansThai.className} antialiased selection:bg-black selection:text-white`}>
        {children}
      </body>
    </html>
  );
}