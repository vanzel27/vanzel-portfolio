import { useEffect, useState } from "react"
import { useTrail, animated, easings } from "@react-spring/web"

import WorkExperience from "./WorkExperience"
import Projects from "./Projects"
import Education from "./Education"
import Resume from "./Resume"
import Blog from "./Blog"
import Contact from "./Contact"
import Misc from "./Misc"
import { GRIDS } from "../constants"

export default function WorkGrid({ setCurrentGrid, animatedStyles }) {
  const [nameIdx, setNameIdx] = useState(0)
  const name = "Work Experience".split("")

  const [subheadingIdx, setSubheadingIdx] = useState(0)
  const subheading = "Here are the places I've worked at over the years".split("")

  // States for animating work experience text
  const [gbytesIdx, setGbytesIdx] = useState(0)
  const gbytes = "Gbytes – Software Engineer".split("")
  
  const [gbytesDescIdx, setGbytesDescIdx] = useState(0)
  const gbytesDesc = "Built front-end modules using Ruby on Rails and Hotwire.".split("")

  const [montranIdx, setMontranIdx] = useState(0)
  const montran = "Montran – Software Engineer".split("")
  
  const [montranDescIdx, setMontranDescIdx] = useState(0)
  const montranDesc = "Automated test suites using Selenium and Jenkins.".split("")

  const [ipserIdx, setIpserIdx] = useState(0)
  const ipser = "IpserLab – Front-End Intern".split("")

  const [ipserDescIdx, setIpserDescIdx] = useState(0)
  const ipserDesc = "Created responsive UI with React and Tailwind CSS.".split("")

  const [darkhorseIdx, setDarkhorseIdx] = useState(0)
  const darkhorse = "DarkHorse Media – Web Intern".split("")

  const [darkhorseDescIdx, setDarkhorseDescIdx] = useState(0)
  const darkhorseDesc = "Built marketing pages with HTML, CSS & JavaScript.".split("")

  useEffect(() => {
    const id = setInterval(() => {
      if (nameIdx < name.length) {
        setNameIdx((prev) => prev + 1)
      } else if (subheadingIdx < subheading.length) {
        setSubheadingIdx((prev) => prev + 1)
      } else if (gbytesIdx < gbytes.length) {
        setGbytesIdx((prev) => prev + 1)
      } else if (gbytesDescIdx < gbytesDesc.length) {
        setGbytesDescIdx((prev) => prev + 1)
      } else if (montranIdx < montran.length) {
        setMontranIdx((prev) => prev + 1)
      } else if (montranDescIdx < montranDesc.length) {
        setMontranDescIdx((prev) => prev + 1)
      }else if (ipserIdx < ipser.length) {
        setIpserIdx((prev) => prev + 1)
      } else if (ipserDescIdx < ipserDesc.length) {
        setIpserDescIdx((prev) => prev + 1)
      } else if (darkhorseIdx < darkhorse.length) {
        setDarkhorseIdx((prev) => prev + 1)
      } else if (darkhorseDescIdx < darkhorseDesc.length) {
        setDarkhorseDescIdx((prev) => prev + 1)
      }
    }, 40)

    return () => {
      clearInterval(id)
    }
  }, [nameIdx, subheadingIdx, gbytesIdx, gbytesDescIdx, montranIdx, montranDescIdx, ipserIdx, ipserDescIdx, darkhorseIdx, darkhorseDescIdx])

  const trails = useTrail(5, {
    from: { scale: 0 },
    to: { scale: 1 },
    leave: { scale: 1 },
    config: {
      easing: easings.easeInBack,
      delay: 300,
    },
  })

  return (
    <animated.div className='grid grid-cols-1 lg:grid-cols-9 lg:grid-rows-9 w-screen lg:h-screen p-5 gap-5 bg-stone-200'>
      <animated.div
        style={animatedStyles}
        className='row-start-4 lg:row-span-3 lg:col-span-7'
      >
        <animated.div
          style={trails[1]}
          className='w-full h-full bg-[#2A9D8F] border border-black p-5 text-white flex flex-col justify-center gap-3'
        >
          <div className='border border-white bg-[#F2E8CF] w-fit px-4 py-2'>
            <span className='text-lg font-bold text-[#2A9D8F]'>
              {gbytes.slice(0, gbytesIdx).join("")}
              {gbytesIdx < gbytes.length && <span className='inline-block w-3 h-0.5 bg-[#BC4749] animate-pulse ml-1'></span>}
            </span>
          </div>
          <div className='border border-white bg-[#F2E8CF] w-fit px-4 py-2'>
            <span className='text-sm text-[#2A9D8F]'>
              {gbytesDesc.slice(0, gbytesDescIdx).join("")}
              {gbytesDescIdx < gbytesDesc.length && <span className='inline-block w-2 h-0.5 bg-[#BC4749] animate-pulse ml-1'></span>}
            </span>
          </div>
        </animated.div>
      </animated.div>

      <animated.div
        style={animatedStyles}
        className='lg:row-span-3 lg:col-span-2'
      >
        <animated.div
          style={trails[3]}
          className='w-full h-full relative bg-[#F4A261] border border-black p-4 flex items-center justify-center'
        >
         {/* Mini SVG Animation */}
        <svg
        viewBox="0 0 500 400"
        className="block mx-auto max-w-full h-auto"
        preserveAspectRatio="xMidYMid"
      >
        <defs>
          <linearGradient id="workGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8ecae6" />
            <stop offset="50%" stopColor="#219ebc" />
            <stop offset="100%" stopColor="#023047" />
          </linearGradient>
        </defs>

        {/* Laptop Mockup - smaller */}
        <rect x="90" y="70" width="320" height="200" rx="15" fill="#333" stroke="#111" strokeWidth="3"/>
        <rect x="100" y="80" width="300" height="25" rx="5" fill="#555"/>
        <circle cx="110" cy="92" r="4" fill="#ff5f57"/>
        <circle cx="125" cy="92" r="4" fill="#ffbd2e"/>
        <circle cx="140" cy="92" r="4" fill="#28c940"/>

        {/* Code Lines */}
        <g transform="translate(110, 120)">
          <rect x="0" y="0" width="240" height="8" rx="2" fill="#ffd166">
            <animate attributeName="width" values="0;240;0" dur="3s" repeatCount="indefinite"/>
          </rect>
          <rect x="0" y="18" width="210" height="8" rx="2" fill="#06d6a0">
            <animate attributeName="width" values="0;210;0" dur="3s" begin="0.5s" repeatCount="indefinite"/>
          </rect>
          <rect x="0" y="36" width="230" height="8" rx="2" fill="#ef476f">
            <animate attributeName="width" values="0;230;0" dur="3s" begin="1s" repeatCount="indefinite"/>
          </rect>
        </g>

        {/* Floating work icons */}
        <text x="50" y="320" fill="#ffd166" fontSize="18" fontWeight="bold" fontFamily="monospace" opacity="0.8">
          API
          <animateTransform attributeName="transform" type="translate" values="0,0;0,-10;0,0" dur="2s" repeatCount="indefinite"/>
        </text>
        <text x="110" y="330" fill="#06d6a0" fontSize="18" fontWeight="bold" fontFamily="monospace" opacity="0.8">
          SQL
          <animateTransform attributeName="transform" type="translate" values="0,0;0,-10;0,0" dur="2s" begin="0.5s" repeatCount="indefinite"/>
        </text>
        <text x="170" y="320" fill="#ef476f" fontSize="18" fontWeight="bold" fontFamily="monospace" opacity="0.8">
          JAVA
          <animateTransform attributeName="transform" type="translate" values="0,0;0,-10;0,0" dur="2s" begin="1s" repeatCount="indefinite"/>
        </text>
        <text x="230" y="330" fill="#8ecae6" fontSize="18" fontWeight="bold" fontFamily="monospace" opacity="0.8">
          Cloud
          <animateTransform attributeName="transform" type="translate" values="0,0;0,-10;0,0" dur="2s" begin="0.7s" repeatCount="indefinite"/>
        </text>
        <text x="300" y="320" fill="#219ebc" fontSize="18" fontWeight="bold" fontFamily="monospace" opacity="0.8">
          HTML/CSS
          <animateTransform attributeName="transform" type="translate" values="0,0;0,-10;0,0" dur="2s" begin="1.2s" repeatCount="indefinite"/>
        </text>
        </svg>
        </animated.div>
      </animated.div>

      <animated.div
        style={animatedStyles}
        className='lg:col-span-3 lg:row-span-6'
      >
        <animated.div
          style={trails[2]}
          className='w-full h-full relative bg-[#F4A261] border border-neutral-900 p-5 text-white flex flex-col justify-center gap-3'
        >
          <div className='border border-white bg-[#F2E8CF] w-fit px-4 py-2'>
            <span className='text-lg font-bold text-[#2A9D8F]'>
              {montran.slice(0, montranIdx).join("")}
              {montranIdx < montran.length && <span className='inline-block w-3 h-0.5 bg-[#BC4749] animate-pulse ml-1'></span>}
            </span>
          </div>
          <div className='border border-white bg-[#F2E8CF] w-fit px-4 py-2'>
            <span className='text-sm text-[#2A9D8F]'>
              {montranDesc.slice(0, montranDescIdx).join("")}
              {montranDescIdx < montranDesc.length && <span className='inline-block w-2 h-0.5 bg-[#BC4749] animate-pulse ml-1'></span>}
            </span>
          </div>
        </animated.div>
      </animated.div>

      <animated.div
        style={animatedStyles}
        onClick={() => setCurrentGrid && setCurrentGrid(GRIDS[0])}
        className='row-start-1 lg:col-span-3 lg:row-span-3'
      >
        <animated.div
          style={trails[0]}
          className='w-full h-full p-10 bg-[#E9C46A] border border-black flex flex-col items-center justify-center gap-3'
        >
          <div className='border border-neutral-900 bg-[#F2E8CF] w-fit px-5 py-3'>
            <span className='text-4xl font-bold text-[#BC4749]' id='home'>
              {name.slice(0, nameIdx).join("")}
              <span className='inline-block mx-2 w-6 h-1 bg-[#BC4749] animate-pulse'></span>
            </span>
          </div>
          <div className='border text-center border-neutral-900 bg-[#F2E8CF] w-fit px-5 py-2'>
            <span className='lg:text-md text-[#BC4749]'>
              {subheading.slice(0, subheadingIdx).join("")}
              <span className='inline-block w-3 h-0.5 mx-1 bg-[#BC4749] animate-pulse'></span>
            </span>
          </div>
        </animated.div>
      </animated.div>

      <animated.div
        style={animatedStyles}
        className='lg:row-span-6 lg:col-span-3'
      >
        <animated.div
          style={trails[4]}
          className='w-full h-full p-10 bg-[#9ad1ea] border border-black flex flex-col items-center justify-center gap-3'
        >
          <div className='border border-white bg-[#F2E8CF] w-fit px-4 py-2'>
            <span className='text-lg font-bold text-[#2A9D8F]'>
              {ipser.slice(0, ipserIdx).join("")}
              {ipserIdx < ipser.length && <span className='inline-block w-3 h-0.5 bg-[#BC4749] animate-pulse ml-1'></span>}
            </span>
          </div>
          <div className='border border-white bg-[#F2E8CF] w-fit px-4 py-2'>
            <span className='text-sm text-[#2A9D8F]'>
              {ipserDesc.slice(0, ipserDescIdx).join("")}
              {ipserDescIdx < ipserDesc.length && <span className='inline-block w-2 h-0.5 bg-[#BC4749] animate-pulse ml-1'></span>}
            </span>
          </div>
        </animated.div>
      </animated.div>

      <animated.div
        style={animatedStyles}
        className='lg:row-span-3 lg:col-span-3'
      >
        <animated.div
          style={trails[4]}
          className='w-full h-full p-10 bg-[#2A9D8F] border border-black flex flex-col items-center justify-center gap-3'
        >
          <div className='border border-white bg-[#F2E8CF] w-fit px-4 py-2'>
            <span className='text-lg font-bold text-[#2A9D8F]'>
              {darkhorse.slice(0, darkhorseIdx).join("")}
              {darkhorseIdx < darkhorse.length && <span className='inline-block w-3 h-0.5 bg-[#6A0572] animate-pulse ml-1'></span>}
            </span>
          </div>
          <div className='border border-white bg-[#F2E8CF] w-fit px-4 py-2'>
            <span className='text-sm text-[#2A9D8F]'>
              {darkhorseDesc.slice(0, darkhorseDescIdx).join("")}
              {darkhorseDescIdx < darkhorseDesc.length && <span className='inline-block w-2 h-0.5 bg-[#6A0572] animate-pulse ml-1'></span>}
            </span>
          </div>
        </animated.div>
      </animated.div>
    </animated.div>
  )
}