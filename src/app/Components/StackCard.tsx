"use client";
import Image from "next/image";

export default function StackCard() {
  const cards = [
    {
      number: "01",
      title: "Creative Landing",
      button: "Check out",
      tag: "UI Project",
      image1: "/mock1.png",
    },
    {
      number: "02",
      title: "Dashboard Design",
      button: "Explore",
      tag: "Web Project",
      image1: "/mock4.png",
    },
    {
      number: "03",
      title: "Collections Launch",
      button: "Check out",
      tag: "UI Project",
      image1: "/mock7.png",
    },
  ];

  return (
    <section className="relative w-full bg-[#0b0b0f] text-white">
      <div
        className="relative"
        style={{ height: `${cards.length * 100}vh` }}
      >
        {cards.map((card, i) => (
          <div key={i} className="sticky top-0 h-screen flex items-center">
            <Card {...card} />
          </div>
        ))}
      </div>
    </section>
  );
}

function Card({
  number,
  title,
  button,
  tag,
  image1,
}: {
  number: string;
  title: string;
  button: string;
  tag: string;
  image1: string;
}) {
  return (
    <div
      className="
        relative flex flex-col md:flex-row items-center justify-between 
        w-full bg-gradient-to-br from-[#1a1a1f] to-[#0e0e12] 
        rounded-2xl md:rounded-3xl 
        p-6 md:p-10 shadow-xl mx-4 md:mx-20
        gap-8
      "
    >
      {/* Left content */}
      <div className="space-y-4 md:space-y-6 max-w-md z-10 text-center md:text-left">
        <p className="text-[3rem] md:text-[5rem] font-extrabold text-white/10 leading-none">
          {number}
        </p>
        <h2 className="text-2xl md:text-4xl font-bold">{title}</h2>
        <button className="px-5 md:px-6 py-2.5 md:py-3 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-lg hover:scale-105 transition">
          {button}
        </button>
        <span className="absolute top-4 md:top-6 right-4 md:right-6 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-white/10 text-xs md:text-sm">
          {tag}
        </span>
      </div>

      {/* Right images */}
      <div className="flex justify-center md:justify-end w-full md:w-auto z-10">
        <Image
          src={image1}
          alt="mockup"
          width={160}
          height={320}
          className="rounded-xl md:rounded-2xl rotate-0 md:rotate-[-10deg] object-contain"
        />
      </div>
    </div>
  );
}
