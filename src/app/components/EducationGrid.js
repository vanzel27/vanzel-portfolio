import { useEffect, useState } from "react"
import { useTrail, animated, easings } from "@react-spring/web"
import { GRIDS } from "../constants"

export default function EducationGrid({ setCurrentGrid, animatedStyles }) {
  const [nameIdx, setNameIdx] = useState(0)
  const name = "Education".split("")

  const [subheadingIdx, setSubheadingIdx] = useState(0)
  const subheading =
    "Here is my educational background and qualifications".split("")

  // Clark University animations
  const [clarkIdx, setClarkIdx] = useState(0)
  const clark = "Clark University".split("")
  
  const [clarkDegreeIdx, setClarkDegreeIdx] = useState(0)
  const clarkDegree = "Master of Science in Computer Science".split("")

  // University of Mumbai animations
  const [mumbaiIdx, setMumbaiIdx] = useState(0)
  const mumbai = "University of Mumbai".split("")
  
  const [mumbaiDegreeIdx, setMumbaiDegreeIdx] = useState(0)
  const mumbaiDegree = "Bachelor of Engineering in IT".split("")

  useEffect(() => {
    const id = setInterval(() => {
      if (nameIdx < name.length) {
        setNameIdx((prev) => prev + 1)
      } else if (subheadingIdx < subheading.length) {
        setSubheadingIdx((prev) => prev + 1)
      } else if (clarkIdx < clark.length) {
        setClarkIdx((prev) => prev + 1)
      } else if (clarkDegreeIdx < clarkDegree.length) {
        setClarkDegreeIdx((prev) => prev + 1)
      } else if (mumbaiIdx < mumbai.length) {
        setMumbaiIdx((prev) => prev + 1)
      } else if (mumbaiDegreeIdx < mumbaiDegree.length) {
        setMumbaiDegreeIdx((prev) => prev + 1)
      }
    }, 40)

    return () => {
      clearInterval(id)
    }
  }, [nameIdx, subheadingIdx, clarkIdx, clarkDegreeIdx, mumbaiIdx, mumbaiDegreeIdx])

  const trails = useTrail(7, {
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
      {/* Clark University - Master's */}
      <animated.div
        style={animatedStyles}
        className='row-start-4 lg:row-span-3 lg:col-span-9'
      >
        <animated.div
          style={trails[1]}
          className='w-full h-full bg-[#2A9D8F] border border-black p-5 text-white flex flex-col justify-center gap-3'
        >
          <div className='border border-white bg-[#F2E8CF] w-fit px-4 py-2'>
            <span className='text-xl font-bold text-[#2A9D8F]'>
              {clark.slice(0, clarkIdx).join("")}
              {clarkIdx < clark.length && <span className='inline-block w-3 h-0.5 bg-[#BC4749] animate-pulse ml-1'></span>}
            </span>
          </div>
          <div className='border border-white bg-[#F2E8CF] w-fit px-4 py-2'>
            <span className='text-md font-semibold text-[#2A9D8F]'>
              {clarkDegree.slice(0, clarkDegreeIdx).join("")}
              {clarkDegreeIdx < clarkDegree.length && <span className='inline-block w-2 h-0.5 bg-[#BC4749] animate-pulse ml-1'></span>}
            </span>
          </div>
        </animated.div>
      </animated.div>

      {/* University of Mumbai - Bachelor's */}
      <animated.div
        style={animatedStyles}
        className='lg:col-span-3 lg:row-span-6'
      >
        <animated.div
          style={trails[2]}
          className='w-full h-full relative bg-[#F4A261] border border-neutral-900 p-5 flex flex-col justify-center gap-3'
        >
          <div className='border border-white bg-[#F2E8CF] w-fit px-4 py-2'>
            <span className='text-lg font-bold text-[#2A9D8F]'>
              {mumbai.slice(0, mumbaiIdx).join("")}
              {mumbaiIdx < mumbai.length && <span className='inline-block w-3 h-0.5 bg-[#BC4749] animate-pulse ml-1'></span>}
            </span>
          </div>
          <div className='border border-white bg-[#F2E8CF] w-fit px-4 py-2'>
            <span className='text-md font-semibold text-[#2A9D8F]'>
              {mumbaiDegree.slice(0, mumbaiDegreeIdx).join("")}
              {mumbaiDegreeIdx < mumbaiDegree.length && <span className='inline-block w-2 h-0.5 bg-[#BC4749] animate-pulse ml-1'></span>}
            </span>
          </div>
        </animated.div>
      </animated.div>

      {/* Title Section */}
      <animated.div
        style={animatedStyles}
        onClick={() => setCurrentGrid(GRIDS[0])}
        className='row-start-1 lg:col-span-3 lg:row-span-3'
      >
        <animated.div
          style={trails[0]}
          className='w-full h-full p-10 bg-[#E9C46A] border border-black flex flex-col items-center justify-center gap-3'
        >
          <div className='border border-neutral-900 bg-[#F2E8CF] w-fit px-5 py-3'>
            <span className='text-5xl font-bold text-[#BC4749]' id='home'>
              {name.slice(0, nameIdx).join("")}
              <span className='inline-block mx-2 w-6 h-1 bg-[#2A9D8F] animate-pulse'></span>
            </span>
          </div>
          <div className='border text-center border-neutral-900 bg-[#F2E8CF] w-fit px-5 py-2'>
            <span className='lg:text-md text-[#BC4749]'>
              {subheading.slice(0, subheadingIdx).join("")}
              <span className='inline-block w-3 h-0.5 mx-1 bg-[#2A9D8F] animate-pulse'></span>
            </span>
          </div>
        </animated.div>
      </animated.div>

      {/* Additional decorative sections */}
      <animated.div
  style={animatedStyles}
  className="lg:col-span-3 lg:row-span-3"
>
  <animated.div
    style={trails[4]}
    className="w-full h-full relative bg-[#9ad1ea] border border-neutral-900 p-4 flex items-center justify-center"
  >
    {/* Computer Science/IT themed SVG */}
    <svg viewBox="0 0 120 80" className="w-full h-full max-w-[200px] max-h-[100px]">
      <defs>
        <linearGradient id="screenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#264653"/>
          <stop offset="100%" stopColor="#2A9D8F"/>
        </linearGradient>
      </defs>

      {/* Computer/Laptop */}
      <rect x="10" y="20" width="100" height="50" rx="5" fill="url(#screenGrad)" stroke="#000" strokeWidth="2"/>
      <rect x="15" y="25" width="90" height="35" rx="2" fill="#000"/>
      
      {/* Screen content - code lines */}
      <g transform="translate(20, 30)">
        <rect x="0" y="0" width="30" height="2" fill="#00ff00">
          <animate attributeName="width" values="0;30;0" dur="3s" repeatCount="indefinite"/>
        </rect>
        <rect x="0" y="5" width="45" height="2" fill="#00ff00">
          <animate attributeName="width" values="0;45;0" dur="3s" begin="0.5s" repeatCount="indefinite"/>
        </rect>
        <rect x="0" y="10" width="35" height="2" fill="#00ff00">
          <animate attributeName="width" values="0;35;0" dur="3s" begin="1s" repeatCount="indefinite"/>
        </rect>
        <rect x="0" y="15" width="50" height="2" fill="#00ff00">
          <animate attributeName="width" values="0;50;0" dur="3s" begin="1.5s" repeatCount="indefinite"/>
        </rect>
        <rect x="0" y="20" width="25" height="2" fill="#00ff00">
          <animate attributeName="width" values="0;25;0" dur="3s" begin="2s" repeatCount="indefinite"/>
        </rect>
      </g>

      {/* Keyboard */}
      <rect x="20" y="72" width="80" height="6" rx="2" fill="#666" stroke="#000"/>
      
      {/* Binary floating around */}
      <text x="5" y="15" fill="#2A9D8F" fontSize="8" opacity="0.7">1010</text>
      <text x="105" y="15" fill="#2A9D8F" fontSize="8" opacity="0.7">1101</text>
      <text x="5" y="85" fill="#2A9D8F" fontSize="8" opacity="0.7">0110</text>
    </svg>
  </animated.div>
</animated.div>


      <animated.div
        style={animatedStyles}
        className='row-start-4 lg:row-span-3 lg:col-span-6'
      >
        <animated.div
          style={trails[4]}
          className='w-full h-full lg:flex justify-center items-center p-4 gap-5 bg-[#2A9D8F] border border-black'
        >
          {/* Animated book stack */}
    <animated.svg
      viewBox="0 0 140 120"
      className="w-1/2 h-auto max-w-[250px]"
      style={{
        transformOrigin: "center",
        animation: "bookMove 4s ease-in-out infinite",
      }}
    >
      <defs>
        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E9C46A" />
          <stop offset="100%" stopColor="#F4A261" />
        </linearGradient>
        <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2A9D8F" />
          <stop offset="100%" stopColor="#264653" />
        </linearGradient>
        <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E76F51" />
          <stop offset="100%" stopColor="#F4A261" />
        </linearGradient>
        <linearGradient id="grad4" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9ad1ea" />
          <stop offset="100%" stopColor="#457b9d" />
        </linearGradient>
        <linearGradient id="grad5" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#cdb4db" />
          <stop offset="100%" stopColor="#b5838d" />
        </linearGradient>
      </defs>

      {/* Bottom book - Science */}
      <rect x="20" y="80" width="100" height="10" rx="2" fill="url(#grad1)" stroke="#000" strokeWidth="0.8" />
      <text x="70" y="88" textAnchor="middle" fill="#000" fontSize="6" fontWeight="bold">Science</text>

      {/* Book 2 - Maths */}
      <rect x="25" y="66" width="90" height="10" rx="2" fill="url(#grad2)" stroke="#000" strokeWidth="0.8" />
      <text x="70" y="74" textAnchor="middle" fill="#fff" fontSize="6" fontWeight="bold">Maths</text>

      {/* Book 3 - UI/UX */}
      <rect x="30" y="52" width="80" height="10" rx="2" fill="url(#grad3)" stroke="#000" strokeWidth="0.8" />
      <text x="70" y="60" textAnchor="middle" fill="#fff" fontSize="6" fontWeight="bold">UI / UX</text>

      {/* Book 4 - OOP */}
      <rect x="35" y="38" width="70" height="10" rx="2" fill="url(#grad4)" stroke="#000" strokeWidth="0.8" />
      <text x="70" y="46" textAnchor="middle" fill="#fff" fontSize="6" fontWeight="bold">OOP</text>

      {/* Top book - DSA */}
      <rect x="40" y="24" width="60" height="10" rx="2" fill="url(#grad5)" stroke="#000" strokeWidth="0.8" />
      <text x="70" y="32" textAnchor="middle" fill="#000" fontSize="6" fontWeight="bold">DSA</text>
    </animated.svg>

    {/* Inline animation keyframes */}
    <style jsx>{`
      @keyframes bookMove {
        0% { transform: translateX(0px); }
        50% { transform: translateX(8px); }
        100% { transform: translateX(0px); }
      }
    `}</style>
        </animated.div>
      </animated.div>
    </animated.div>
  )
}