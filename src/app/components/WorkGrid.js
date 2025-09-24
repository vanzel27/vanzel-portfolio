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
        
<svg viewBox="0 0 120 120" className="w-36 h-28 ml-auto">
  {/* Ruby gem animation */}
  <defs>
    <linearGradient id="rubyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#cc342d"/>
      <stop offset="50%" stopColor="#e74c3c"/>
      <stop offset="100%" stopColor="#c0392b"/>
    </linearGradient>
    <filter id="glow">
      <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
      <feMerge> 
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  
  {/* Rotating Rails logo inspired shape */}
  <g transform="translate(60,60)">
    <polygon 
      points="-20,-30 20,-30 30,-10 20,30 -20,30 -30,-10" 
      fill="url(#rubyGrad)"
      filter="url(#glow)"
      stroke="#fff"
      strokeWidth="2"
    >
      <animateTransform 
        attributeName="transform" 
        type="rotate" 
        from="0" 
        to="360" 
        dur="8s" 
        repeatCount="indefinite"
      />
      <animate 
        attributeName="opacity" 
        values="0.7;1;0.7" 
        dur="3s" 
        repeatCount="indefinite"
      />
    </polygon>
    
    {/* Inner gem facets */}
    <polygon 
      points="-10,-15 10,-15 15,-5 10,15 -10,15 -15,-5" 
      fill="#fff"
      opacity="0.3"
    >
      <animateTransform 
        attributeName="transform" 
        type="rotate" 
        from="0" 
        to="-360" 
        dur="6s" 
        repeatCount="indefinite"
      />
    </polygon>
  </g>
  
  {/* Orbiting code symbols */}
  <circle cx="90" cy="60" r="3" fill="#2A9D8F">
    <animateTransform 
      attributeName="transform" 
      type="rotate" 
      from="0 60 60" 
      to="360 60 60" 
      dur="4s" 
      repeatCount="indefinite"
    />
  </circle>
  <circle cx="30" cy="60" r="3" fill="#F4A261">
    <animateTransform 
      attributeName="transform" 
      type="rotate" 
      from="180 60 60" 
      to="540 60 60" 
      dur="4s" 
      repeatCount="indefinite"
    />
  </circle>
</svg>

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
        id='e68ZndEqcxF1'
        className='w-full lg:absolute bottom-0'
        viewBox='0 0 455 512'
        cached='false'
      >
        <g
          id='e68ZndEqcxF44_ts'
          transform='translate(311.400408,348.20992) scale(0,0)'
        >
          <g transform='translate(-150.210518,-169.627434)'>
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(85.833089 119.145279)'
              fill='#207a70'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(85.833089 145.43027)'
              fill='#64e1d1'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(112.42487 119.945149)'
              fill='#2a9d8f'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(139.805379 119.945149)'
              fill='#3ac6b5'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(112.42487 146.23014)'
              fill='#64e1d1'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(139.805379 146.23014)'
              fill='#2a9d8f'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(139.81095 172.515131)'
              fill='#64e1d1'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(112.430441 172.515131)'
              fill='#3ac6b5'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(167.20743 172.515131)'
              fill='#64e1d1'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(194.587939 172.515131)'
              fill='#2a9d8f'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(194.582368 146.23014)'
              fill='#64e1d1'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(194.587939 200.109588)'
              fill='#64e1d1'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(167.20743 200.109588)'
              fill='#2a9d8f'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(139.81095 200.109588)'
              fill='#207a70'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(112.430441 200.109588)'
              fill='#3ac6b5'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(85.83866 199.309718)'
              fill='#207a70'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(167.201859 146.23014)'
              fill='#3ac6b5'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(167.20743 120.309199)'
              fill='#207a70'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(194.223888 119.945149)'
              fill='#3ac6b5'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(85.83866 171.715261)'
              fill='#2a9d8f'
              stroke='#000'
            />
          </g>
        </g>
        <g
          id='e68ZndEqcxF65_ts'
          transform='translate(160.333152,347.410049) scale(0,0)'
        >
          <g transform='translate(-150.210518,-169.627434)'>
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(85.833089 119.145279)'
              fill='#207a70'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(85.833089 145.43027)'
              fill='#2a9d8f'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(112.42487 119.945149)'
              fill='#2a9d8f'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(139.805379 119.945149)'
              fill='#207a70'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(112.42487 146.23014)'
              fill='#3ac6b5'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(139.805379 146.23014)'
              fill='#2a9d8f'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(139.81095 172.515131)'
              fill='#64e1d1'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(112.430441 172.515131)'
              fill='#207a70'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(167.20743 172.515131)'
              fill='#64e1d1'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(194.587939 172.515131)'
              fill='#3ac6b5'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(194.582368 146.23014)'
              fill='#207a70'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(194.587939 200.109588)'
              fill='#2a9d8f'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(167.20743 200.109588)'
              fill='#3ac6b5'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(139.81095 200.109588)'
              fill='#207a70'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(112.430441 200.109588)'
              fill='#2a9d8f'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(85.83866 199.309718)'
              fill='#64e1d1'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(167.201859 146.23014)'
              fill='#3ac6b5'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(167.20743 120.309199)'
              fill='#3ac6b5'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(194.223888 119.945149)'
              fill='#2a9d8f'
              stroke='#000'
            />
            <rect
              width='20'
              height='20'
              rx='0'
              ry='0'
              transform='translate(85.83866 171.715261)'
              fill='#3ac6b5'
              stroke='#000'
            />
          </g>
        </g>
        <g
          id='e68ZndEqcxF86'
          transform='translate(8.36678 48.86324)'
          opacity='0'
        >
          <g
            id='e68ZndEqcxF87_tr'
            transform='translate(341.648742,398.036917) rotate(360)'
          >
            <polygon
              points='34.5,10.52 38.691358,27.458014 54.549383,20.174174 43.91358,34.01347 59.5,41.865203 42.049383,42.180013 45.623457,59.26 34.5,45.81576 23.376543,59.26 26.950617,42.180013 9.5,41.865203 25.08642,34.01347 14.450617,20.174174 30.308642,27.458014 34.5,10.52'
              transform='translate(-35.204326,-37.057694)'
              fill='#e9c46a'
              stroke='#000'
            />
          </g>
          <g
            id='e68ZndEqcxF88_tr'
            transform='translate(87.145649,222.715121) rotate(0)'
          >
            <polygon
              id='e68ZndEqcxF88'
              points='29.5,10.52 32.853086,24.069716 45.539506,18.242943 37.030864,29.313812 49.5,35.594876 35.539506,35.846711 38.398766,49.51 29.5,38.75516 20.601234,49.51 23.460494,35.846711 9.5,35.594876 21.969136,29.313812 13.460494,18.242943 26.146914,24.069716 29.5,10.52'
              transform='translate(-29.5,-30.015)'
              fill='#e9c46a'
              stroke='#000'
            />
          </g>
          <path
            id='e68ZndEqcxF89'
            d='M43.5,48.5c-7.269841,5.777778-9.611111,10.460318-12.5,25-2.888889-14.539682-5.230159-19.222222-12.5-25c7.269841-5.777777,9.611111-10.460317,12.5-25c2.888889,14.539683,5.230159,19.222223,12.5,25Z'
            transform='translate(75.686295 357.451792)'
            fill='#94d1ee'
            stroke='#000'
          />
          <g
            id='e68ZndEqcxF90_tr'
            transform='translate(45.433396,314.439505) rotate(0)'
          >
            <path
              id='e68ZndEqcxF90'
              d='M35.47,10.52L39.823982,26.158298L56.297299,19.433374L45.248827,32.210729L61.44,39.45997L43.312299,39.750623L47.025048,55.52L35.47,43.107387L23.914952,55.52L27.627701,39.750623L9.5,39.45997L25.691173,32.210729L14.642701,19.433374L31.116018,26.158298L35.47,10.52Z'
              transform='translate(-35.47,-33.02)'
              fill='#faaf66'
              stroke='#000'
            />
          </g>
          <g
            id='e68ZndEqcxF91_tr'
            transform='translate(402.534766,222.715121) rotate(-8.485073)'
          >
            <polygon
              points='29.5,10.52 32.853086,24.069716 45.539506,18.242943 37.030864,29.313812 49.5,35.594876 35.539506,35.846711 38.398766,49.51 29.5,38.75516 20.601234,49.51 23.460494,35.846711 9.5,35.594876 21.969136,29.313812 13.460494,18.242943 26.146914,24.069716 29.5,10.52'
              transform='translate(-29.5,-30.015)'
              fill='#e76f51'
              stroke='#000'
            />
          </g>
          <path
            id='e68ZndEqcxF92'
            d='M38.5,43.5c-5.815873,4.622222-7.688889,8.368254-10,20-2.311111-11.631746-4.184127-15.377778-10-20c5.815873-4.622222,7.688889-8.368254,10-20c2.311111,11.631746,4.184127,15.377778,10,20Z'
            transform='matrix(.983914 0.178642-.178642 0.983914 372.251049 310.482758)'
            fill='#e76f51'
            stroke='#000'
          />
          
          <path
            id='e68ZndEqcxF95'
            d='M43.5,48.5c-7.269841,5.777778-9.611111,10.460318-12.5,25-2.888889-14.539682-5.230159-19.222222-12.5-25c7.269841-5.777777,9.611111-10.460317,12.5-25c2.888889,14.539683,5.230159,19.222223,12.5,25Z'
            transform='matrix(.967608-.252457 0.252457 0.967608 203.666518 310.477444)'
            fill='#94d1ee'
            stroke='#000'
          />
          <path
            id='e68ZndEqcxF97'
            d='M26,14L28.869231,22.069231L36.607692,18.392308L32.930769,26.130769L41,29L32.930769,31.869231L36.607692,39.607692L28.869231,35.930769L26,44L23.130769,35.930769L15.392308,39.607692L19.069231,31.869231L11,29L19.069231,26.130769L15.392308,18.392308L23.130769,22.069231L26,14Z'
            transform='translate(108.186295 396.816449)'
            fill='#faaf66'
            stroke='#000'
          />
          <g
            id='e68ZndEqcxF98_tr'
            transform='translate(109.186295,93.628666) rotate(0)'
          >
            
          </g>
          <circle
            id='e68ZndEqcxF99'
            r='5'
            transform='translate(382.534766 164.340673)'
            fill='#fff'
            stroke='#000'
          />
          <circle
            r='4'
            transform='translate(135.566804 384.951792)'
            fill='#94d1ee'
            stroke='#000'
          />
          <circle
            r='5'
            transform='translate(320.03054 435.816449)'
            fill='#fff'
            stroke='#000'
          />
          <circle
            r='5'
            transform='translate(377.534766 385.951792)'
            fill='#94d1ee'
            stroke='#000'
          />
          <circle
            r='2.5'
            transform='translate(370.034766 428.316449)'
            fill='#fff'
            stroke='#000'
          />
          <circle
            id='e68ZndEqcxF104'
            r='5'
            transform='translate(60.140082 358.229092)'
            fill='#fff'
            stroke='#000'
          />
          <circle
            id='e68ZndEqcxF106'
            r='7.5'
            transform='translate(238.59892 237.44777)'
            fill='#fada90'
            stroke='#000'
          />
          <circle
            r='4'
            transform='translate(71.640082 72.013785)'
            fill='#fff'
            stroke='#000'
          />
        </g>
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
<svg viewBox="0 0 140 100" className="w-36 h-28 ml-auto">
  <defs>
    <linearGradient id="testGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stopColor="#27ae60"/>
      <stop offset="50%" stopColor="#2ecc71"/>
      <stop offset="100%" stopColor="#27ae60"/>
    </linearGradient>
  </defs>
  
  {/* Browser window with Selenium grid */}
  <rect x="10" y="20" width="120" height="70" rx="5" fill="#34495e" stroke="#2c3e50" strokeWidth="2"/>
  <rect x="10" y="20" width="120" height="15" rx="5" fill="#e74c3c"/>
  
  {/* Traffic lights */}
  <circle cx="25" cy="27.5" r="3" fill="#e74c3c"/>
  <circle cx="35" cy="27.5" r="3" fill="#f39c12"/>
  <circle cx="45" cy="27.5" r="3" fill="#27ae60"/>
  
  {/* Test grid animation */}
  <g transform="translate(20, 45)">
    {[0, 1, 2, 3].map(row => 
      [0, 1, 2, 3, 4, 5].map(col => (
        <rect 
          key={`${row}-${col}`}
          x={col * 15} 
          y={row * 8} 
          width="12" 
          height="6" 
          fill="url(#testGrad)"
          opacity="0.3"
        >
          <animate 
            attributeName="opacity" 
            values="0.3;1;0.3" 
            dur="2s" 
            begin={`${(row * 6 + col) * 0.1}s`}
            repeatCount="indefinite"
          />
        </rect>
      ))
    )}
  </g>
  
  {/* Jenkins pipeline visualization */}
  <g transform="translate(20, 75)">
    <rect x="0" y="0" width="15" height="8" rx="2" fill="#2A9D8F">
      <animate attributeName="fill" values="#2A9D8F;#27ae60;#2A9D8F" dur="3s" repeatCount="indefinite"/>
    </rect>
    <line x1="15" y1="4" x2="25" y2="4" stroke="#fff" strokeWidth="2"/>
    <rect x="25" y="0" width="15" height="8" rx="2" fill="#F4A261">
      <animate attributeName="fill" values="#F4A261;#27ae60;#F4A261" dur="3s" begin="0.5s" repeatCount="indefinite"/>
    </rect>
    <line x1="40" y1="4" x2="50" y2="4" stroke="#fff" strokeWidth="2"/>
    <rect x="50" y="0" width="15" height="8" rx="2" fill="#E76F51">
      <animate attributeName="fill" values="#E76F51;#27ae60;#E76F51" dur="3s" begin="1s" repeatCount="indefinite"/>
    </rect>
  </g>
</svg>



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
        <svg viewBox="0 0 200 140" className="w-40 h-32 ml-auto">
  <defs>
    <linearGradient id="webGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#f39c12"/>
      <stop offset="50%" stopColor="#e67e22"/>
      <stop offset="100%" stopColor="#d35400"/>
    </linearGradient>
  </defs>
  
  {/* Browser mockup - much larger */}
  <rect x="5" y="10" width="170" height="110" rx="12" fill="#2c3e50" stroke="#34495e" strokeWidth="3"/>
  <rect x="5" y="10" width="170" height="30" rx="12" fill="#34495e"/>
  <rect x="15" y="50" width="150" height="65" rx="6" fill="#ecf0f1"/>
  
  {/* URL bar - larger */}
  <rect x="60" y="20" width="100" height="15" rx="8" fill="#95a5a6"/>
  
  {/* Traffic lights - bigger */}
  <circle cx="25" cy="27" r="5" fill="#e74c3c"/>
  <circle cx="40" cy="27" r="5" fill="#f39c12"/>
  <circle cx="55" cy="27" r="5" fill="#27ae60"/>
  
  {/* Animated HTML structure - scaled up */}
  <g transform="translate(25, 60)">
    {/* Header */}
    <rect x="0" y="0" width="140" height="12" rx="3" fill="#3498db">
      <animate attributeName="width" values="30;140;30" dur="4s" repeatCount="indefinite"/>
    </rect>
    
    {/* Navigation */}
    <rect x="0" y="18" width="120" height="8" rx="2" fill="#2A9D8F">
      <animate attributeName="width" values="0;120;0" dur="4s" begin="0.5s" repeatCount="indefinite"/>
    </rect>
    
    {/* Content blocks */}
    <rect x="0" y="30" width="90" height="6" rx="2" fill="#F4A261">
      <animate attributeName="width" values="0;90;0" dur="4s" begin="1s" repeatCount="indefinite"/>
    </rect>
    <rect x="0" y="40" width="130" height="6" rx="2" fill="#E76F51">
      <animate attributeName="width" values="0;130;0" dur="4s" begin="1.5s" repeatCount="indefinite"/>
    </rect>
    <rect x="0" y="50" width="100" height="6" rx="2" fill="#BC4749">
      <animate attributeName="width" values="0;100;0" dur="4s" begin="2s" repeatCount="indefinite"/>
    </rect>
  </g>
  
  {/* Floating code symbols - bigger and repositioned */}
  <text x="30" y="130" fill="#f39c12" fontSize="16" fontWeight="bold" fontFamily="monospace" opacity="0.8">
    HTML
    <animateTransform attributeName="transform" type="translate" values="0,0; 0,-8; 0,0" dur="2s" repeatCount="indefinite"/>
  </text>
  <text x="80" y="130" fill="#2A9D8F" fontSize="16" fontWeight="bold" fontFamily="monospace" opacity="0.8">
    CSS
    <animateTransform attributeName="transform" type="translate" values="0,0; 0,-8; 0,0" dur="2s" begin="0.7s" repeatCount="indefinite"/>
  </text>
  <text x="125" y="130" fill="#E76F51" fontSize="16" fontWeight="bold" fontFamily="monospace" opacity="0.8">
    JS
    <animateTransform attributeName="transform" type="translate" values="0,0; 0,-8; 0,0" dur="2s" begin="1.4s" repeatCount="indefinite"/>
  </text>
</svg>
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
<svg viewBox="0 0 120 120" className="w-32 h-32">
          <defs>
            <linearGradient id="reactGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#61dafb"/>
              <stop offset="100%" stopColor="#21a0c4"/>
            </linearGradient>
          </defs>
          
          {/* React atom structure */}
          <g transform="translate(60, 60)">
            {/* Electron orbits */}
            <ellipse cx="0" cy="0" rx="40" ry="15" fill="none" stroke="#61dafb" strokeWidth="2" opacity="0.7">
              <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="6s" repeatCount="indefinite"/>
            </ellipse>
            <ellipse cx="0" cy="0" rx="40" ry="15" fill="none" stroke="#61dafb" strokeWidth="2" opacity="0.7">
              <animateTransform attributeName="transform" type="rotate" from="60" to="420" dur="6s" repeatCount="indefinite"/>
            </ellipse>
            <ellipse cx="0" cy="0" rx="40" ry="15" fill="none" stroke="#61dafb" strokeWidth="2" opacity="0.7">
              <animateTransform attributeName="transform" type="rotate" from="120" to="480" dur="6s" repeatCount="indefinite"/>
            </ellipse>
            
            {/* Center nucleus */}
            <circle cx="0" cy="0" r="6" fill="url(#reactGrad)">
              <animate attributeName="r" values="6;8;6" dur="2s" repeatCount="indefinite"/>
            </circle>
            
            {/* Orbiting electrons */}
            <circle cx="40" cy="0" r="3" fill="#61dafb">
              <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="6s" repeatCount="indefinite"/>
            </circle>
            <circle cx="20" cy="34.6" r="3" fill="#61dafb">
              <animateTransform attributeName="transform" type="rotate" from="60 0 0" to="420 0 0" dur="6s" repeatCount="indefinite"/>
            </circle>
            <circle cx="-20" cy="34.6" r="3" fill="#61dafb">
              <animateTransform attributeName="transform" type="rotate" from="120 0 0" to="480 0 0" dur="6s" repeatCount="indefinite"/>
            </circle>
          </g>
          
          {/* Component brackets */}
          <text x="10" y="30" fill="#2A9D8F" fontSize="16" fontFamily="monospace" opacity="0.5">{'<'}</text>
          <text x="105" y="30" fill="#2A9D8F" fontSize="16" fontFamily="monospace" opacity="0.5">{'>'}</text>
          <text x="10" y="100" fill="#2A9D8F" fontSize="16" fontFamily="monospace" opacity="0.5">{'</'}</text>
          <text x="95" y="100" fill="#2A9D8F" fontSize="16" fontFamily="monospace" opacity="0.5">{'>'}</text>
        </svg>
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