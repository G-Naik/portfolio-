import React from "react";

export default function Projects() {
  return (
    <div className="px-4">
      <div>
        <h1 className="text-[2rem] md:text-[36px] tracking-tighter font-semibold">
          Projects
        </h1>
      </div>
      <h2 className="text-[2rem] md:text-[30px] flex items-center gap-4 tracking-tighter justify-center md:py-8">
        Showcasing the Best
        <img
          src="https://cdn-icons-png.flaticon.com/128/1356/1356479.png"
          alt="rocket"
          className="w-8 h-8"
        />
      </h2>
      <section className="flex justify-center items-center flex-col py-10 gap-4 ">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
             className="w-full min-h-[270px] max-h-[270px] md:max-w-[920px] md:max-h-[360px] md:rounded-4xl rounded-2xl bg-linear-to-r from-[#202020] to-[#dfdfdf] overflow-hidden sticky top-10 md:m-auto">
            <div className="text-white font-black text-[240px] md:text-[380px] absolute md:-translate-x-1/6 md:-translate-y-1/12
                -translate-x-1/6 translate-y-4
            ">
              {item}
            </div>
            <div className="lg-btn absolute right-4 top-2 px-2 py-2">
              It's Project Pill
            </div>

            <div className="absolute md:bottom-10 md:left-60  left-34 bottom-6">
              <h1 className="font-semibold md:text-4xl text-[1.4rem] text-white pb-2">
                Youtube - Clone
              </h1>
              <a
                href=""
                target="_blank"
                className="block text-white px-2 py-2 bg-[#202020] w-fit rounded-md "
              >
                CheckOut
              </a>
            </div>

            <div className="w-full h-full overflow-x-hidden">
              <img
                src="https://static.vecteezy.com/vite/assets/photo-masthead-375-BoK_p8LG.webp"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
