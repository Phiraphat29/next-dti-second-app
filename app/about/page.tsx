import React from "react";
import { K2D, Charm } from "next/font/google";
import localFont from "next/font/local";

const k2d = K2D({
  subsets: ["thai", "latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
});

const charm = Charm({
  subsets: ["thai", "latin"],
  weight: ["400", "700"],
});

const khaikhem = localFont({
  src: "../fonts/KhaikhemDemo.ttf",
  weight: "400",
});

export default function Page() {
  return (
    <div className="p-10">
      <h1 className="text-4xl text-center text-blue-500 font-bold">
        About Page
      </h1>
      <h3
        className={`text-2xl text-center text-blue-600 font-bold ${k2d.className}`}
      >
        เกี่ยวกับเรา
      </h3>
      <h3
        className={`text-2xl text-center text-blue-600 font-bold ${charm.className}`}
      >
        ยินดีต้อนรับ
      </h3>
      <hr className="my-5 mx-10" />
      <p className={`${khaikhem.className}`}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis impedit
        quasi eius nemo eveniet excepturi laborum possimus molestiae quam eos?
      </p>
    </div>
  );
}
