"use client"

import ArrowSvg from "./svg/ArrowSvg";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useState, useRef } from "react";

const Drawer = ({ title, children }) => {
  const [opened, setOpened] = useState(true)
  const contentRef = useRef(null)
  const svgRef = useRef(null)

  gsap.registerPlugin(useGSAP)

  useGSAP(() => {
    const timings = {
      duration: .3,
      ease: "power2.out"
    }

    if (opened) {
      gsap.to(contentRef.current, { opacity: 1, scaleY: 1, height: "auto", paddingTop: "16px", paddingBottom: "16px", transformOrigin: "top", ...timings })
      gsap.to(svgRef.current, { rotateZ: 90, transformOrigin: "center", ...timings })
    } else {
      gsap.to(svgRef.current, { rotateZ: 0, transformOrigin: "center", ...timings })
      gsap.to(contentRef.current, { opacity: 0, scaleY: 0, height: 0, paddingTop: 0, paddingBottom: 0, transformOrigin: "top", ...timings })

    }
  }, [opened])

  return (

    <>
      <div
        className="flex gap-2 items-center mb-0 hover:cursor-pointer px-4 py-4 select-none"
        onClick={() => {
          setOpened(!opened)
        }}
      >
        <span ref={svgRef} className="">
          <ArrowSvg size={20}></ArrowSvg>
        </span>
        <span className="text-xl font-medium">{title}</span>
      </div>
      <div ref={contentRef} className="px-4 py-4">{children}</div>

    </ >

  );
}

export default Drawer;
