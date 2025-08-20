import React from "react";
import Image from "next/image";
import Coffee2 from "./images/Coffee2.jpg";
import Coffee3 from "./images/Coffee3.jpg";

export default function HomePage() {
  return (
    <div className="p-10">
      <h1 className="text-4xl text-center text-amber-500 font-bold">
        SAU-Coffee Cafe
      </h1>
      <h3 className="text-2xl text-center text-amber-600 font-bold">
        ยินดีต้อนรับสู่ร้านกาแฟสาย U
      </h3>
      <hr className="my-5 mx-10" />
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis impedit
        quasi eius nemo eveniet excepturi laborum possimus molestiae quam eos?
      </p>
      <Image
        src="/Coffee1.jpg"
        alt="กาแฟ"
        width={400}
        height={400}
        className="flex justify-center rounded-4xl mx-auto my-5"
      />
      <div className="flex justify-center gap-7 my-5">
        <Image
          src={Coffee2}
          alt="กาแฟ"
          width={400}
          height={400}
          className="flex justify-center rounded-4xl mx-auto my-5"
        />
        <Image
          src={Coffee3}
          alt="กาแฟ"
          width={400}
          height={400}
          className="flex justify-center rounded-4xl mx-auto my-5"
        />
      </div>
      <Image
        src="https://cdn.pixabay.com/photo/2020/02/19/16/27/coffee-4862622_960_720.jpg"
        alt="กาแฟ"
        width={400}
        height={400}
        className="flex justify-center rounded-4xl mx-auto my-5"
      />
    </div>
  );
}
