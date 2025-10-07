"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export default function About() {
  const introScroll = useRef<HTMLDivElement | null>(null)
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const imageRef = useRef<HTMLImageElement | null>(null)
  const cardRef = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    if (!introScroll.current || !sectionRef.current || !imageRef.current) return

    // Intro text scroll
    gsap.to(introScroll.current, {
      x: "-50%",
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: ".main",
        start: "top top",
        end: "bottom top",
        scrub: 2,
        pin: true,
      },
    })

    // Scatter positions: Desktop vs Mobile
    const scatterDesktop = [
      { x: -250, y: -150 },
      { x: 400, y: -120 },
      { x: -400, y: 100 },
      { x: 200, y: 100 },
    ]

    const scatterMobile = [
      { x: -80, y: -300 },
      { x: 100, y: -350 },
      { x: -60, y: 200 },
      { x: 90, y: 280 },
    ]

    // Choose based on screen width
    const scatterPositions = window.innerWidth < 768 ? scatterMobile : scatterDesktop

    // Timeline for image scaling + cards
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 10%",
        end: "+=3000",
        scrub: true,
        pin: true,
      },
    })

    // Stage 1: scale image
    tl.to(imageRef.current, {
      scale: 1.2,
      duration: 1,
      ease: "power2.out",
    })

    // Stage 2: stack cards in center
    tl.to(
      cardRef.current,
      {
        y: 0,
        x: 0,
        skew: (i) => i * 0.75,
        scale: 1,
        stagger: 0.25,
        duration: 1,
        ease: "power3.out",
      },
      "-=0.2"
    )

    // Stage 3: scatter cards responsively
    tl.to(cardRef.current, {
      x: (i) => scatterPositions[i].x,
      y: (i) => scatterPositions[i].y,
      stagger: 0.5,
      duration: 1.5,
      ease: "power3.inOut",
    })
  }, [])

  return (
    <div className="px-10">
      <section className="main md:w-screen md:h-screen md:flex md:items-center">
        <div
          ref={introScroll}
          className="font-black text-[20vw] md:text-[40vw] tracking-tighter text-nowrap"
        >
          Who I Am
        </div>
      </section>

      <div ref={sectionRef}>
        <div className="w-[90%] h-[80%] m-auto relative">
          {/* Background image */}
          <img
            ref={imageRef}
            src="https://media.istockphoto.com/id/517188688/photo/mountain-landscape.jpg?s=612x612&w=0&k=20&c=A63koPKaCyIwQWOTFBRWXj_PwCrR4cEoOw2S9Q7yVl8="
            alt=""
            className="w-full h-full object-cover"
          />

          {/* Cards */}
          <div className="absolute inset-0 flex justify-center items-center">
            {[1, 2, 3, 4].map((item, i) => (
              <div
                key={item}
                className={`aspect-[4/3] absolute 
                  w-[clamp(200px,40vw,360px)] 
                  rounded-md overflow-hidden translate-y-[80vh] scale-75`}
                ref={(el) => {
                  if (el) cardRef.current[i] = el
                }}
              >
                <img
                  src="https://media.istockphoto.com/id/517188688/photo/mountain-landscape.jpg?s=612x612&w=0&k=20&c=A63koPKaCyIwQWOTFBRWXj_PwCrR4cEoOw2S9Q7yVl8="
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
