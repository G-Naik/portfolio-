import React from "react";

export default function Home() {
  return (
    <section  className="md:px-[6vw]">
    <div
      className="flex justify-center flex-col items-center w-full gap-[5vh] main-bg"
      style={{
        padding: "10vh 5vw 50px",
      }}
    >
      <div className="border-[1px] border-[#202020d3] px-[12px] py-[12px] rounded-full flex gap-4">Ganesh Naik L R</div>
      <div className="flex flex-col md:gap-[5vh] gap-[3vh] items-center">
        <h1
          className="md:text-[68px] text-[2rem] text-center font-normal"
          style={{
            letterSpacing: "-3.225px",
            lineHeight: "64.5px",
        }}
        >
          Crafting Digital Experiences!
        </h1>
        <p
          className="max-w-[720px] text-center md:text-[20px] text-[1.2rem]"
          style={{
              letterSpacing: "-.737px",
            }}
            >
          A passionate Web Developer — Every line of code I write is a part of a
          larger story — story of problem-solving, continuous learning, and
          design that works. I'm not just building websites, I'm crafting
          experiences you'll remember.
        </p>
        <div className="flex flex-col justify-center gap-[1.5vh]">
          <div className="flex gap-4 items-center justify-center px-[24px] bg-[#202020] rounded-full py-[12px] text-white">
            <a href="./resume.pdf" className="pl-2">
              Download me
            </a>
            <p className="w-[30px] h-[30px] rounded-full flex items-center justify-center gradient">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="11"
                height="8"
                viewBox="0 0 11 8"
                fill="none"
                >
                <path
                  d="M10.3837 4.1903C10.5623 4.01171 10.5623 3.72217 10.3837 3.54359L7.47357 0.633411C7.29498 0.454828 7.00544 0.454828 6.82686 0.633411C6.64828 0.811994 6.64828 1.10153 6.82686 1.28012L9.41369 3.86694L6.82686 6.45377C6.64828 6.63235 6.64828 6.92189 6.82686 7.10048C7.00544 7.27906 7.29498 7.27906 7.47357 7.10048L10.3837 4.1903ZM0 4.32423H10.0604V3.40965H0V4.32423Z"
                  fill="#fff"
                  ></path>
              </svg>
            </p>
          </div>
          <div className="text-center flex items-center justify-center gap-2 text-[#20202098]">
            <div>
              <img src="https://cdn-icons-png.flaticon.com/128/1250/1250680.png" alt="" className="w-6 h-6" />
            </div>
            <div className="tracking-tighter">
              Yes that's my resume
            </div>
          </div>
        </div>
      </div>
    </div>
    </section>
  );
}
