import type { Metadata } from "next";
// import { Noto_Sans_Thai } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

// const notoSansThai = Noto_Sans_Thai({
//   subsets: ["thai", "latin"],
//   weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
// });

const PANIAsanademo = localFont({
  src: "./fonts/357PANIAsanaDemo-Regular.ttf",
  weight: "400",
});

export const metadata: Metadata = {
  title: "DTI SAU Wow Wow Wow",
  description: "เว็บขายกาแฟออนไลน์ ส่งทุกที่ ทุกเวลา 24 ชม.",
  keywords: ["DTI", "SAU", "Coffee", "กาแฟ", "24 ชั่วโมง"],
  icons: {
    icon: {
      url: "/next.svg",
      type: "image/svg+xml",
    },
  },
  authors: [{ name: "DTI SAU team", url: "https://sautechnology.com" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${PANIAsanademo.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
