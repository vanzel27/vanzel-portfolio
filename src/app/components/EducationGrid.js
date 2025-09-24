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
          className='w-full h-full relative bg-[#9ad1ea] border border-neutral-900 p-5 flex flex-col justify-center gap-3'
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
          {/* Computer Science/IT themed SVG */}
          <svg viewBox="0 0 120 80" className="w-24 h-16 mt-4">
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
        className='lg:col-span-3 lg:row-span-6'
      >
        <animated.div
          style={trails[4]}
          className='w-full h-full relative bg-[#9ad1ea] border border-neutral-900 p-4 flex items-center justify-center'
        >
                    <svg
        className='w-full lg:absolute bottom-0'
        id='eUbxc2KBHAG1'
        viewBox='0 0 455 256'
        cached='false'
      >
        {/* Your existing SVG paths - keeping them as is */}
        <path
          d='M88.940698,237.042395c-.645567-33.140293-9.037246-59.697494-19.647416-62.178308s-20.176425,19.877561-22.397446,52.347599c-4.17191-4.742808-8.838797-2.121739-12.218951,6.862543s-4.951754,22.944805-4.114799,36.55176c.1551,2.3714.826457,4.068421,1.60205,4.049582h66.543249c.447953.003928.876653-.567965,1.18526-1.58116s.469877-2.378245.445878-3.774062c-.181238-10.375307-1.713925-32.277954-11.397825-32.277954Z'
          transform='translate(17.665026-18.645492)'
          fill='#2a9d8f'
          stroke='#000'
        />
        <g>
          <rect
            width='80'
            height='80'
            rx='0'
            ry='0'
            transform='translate(97.5 176)'
            fill='#e9c46a'
            stroke='#000'
          />
          <rect
            width='50'
            height='46'
            rx='0'
            ry='0'
            transform='translate(111.219823 187)'
            fill='#98d5f4'
            stroke='#000'
          />
          <line
            x1='0'
            y1='-23'
            x2='0'
            y2='23'
            transform='translate(136.219823 210)'
            fill='none'
            stroke='#000'
          />
          <line
            x1='-25'
            y1='0'
            x2='25'
            y2='0'
            transform='translate(137.5 210)'
            fill='none'
            stroke='#000'
          />
        </g>
        <ellipse
          rx='17.5'
          ry='17.5'
          transform='translate(234.347826 46.619825)'
          fill='#e9c46a'
          stroke='#000'
        />
        <g transform='translate(-442.012952-75.039706)'>
          <g id='eUbxc2KBHAG10_to' transform='translate(562.451659,9.317477)'>
            <path
              d='M99.110816,112.531384c-1.408505.001042-2.808325.220589-4.149535.650809-3.644714-11.178819-14.200149-18.634402-25.952905-18.331221s-21.909848,8.293076-24.97349,19.644949c-.463019-.068658-.930247-.10507-1.398312-.108973-5.193729,0-9.833582,4.192425-9.987941,10.152631-.010611.33756.115455.665115.349634.908439s.556641.381818.894319.384099h77.512478c.359322-.002019.700397-.158591.936195-.429762s.343509-.630714.295651-.986884c-.882233-6.797862-6.672053-11.884824-13.526094-11.884087Z'
              transform='translate(0,0)'
              fill='#fff'
              stroke='#000'
            />
          </g>
          <g id='eUbxc2KBHAG11_to' transform='translate(778.945551,21.607485)'>
            <path
              d='M65.879427,103.683892c-.704252.000521-1.404162.110259-2.074767.3253-1.822357-5.587604-7.100075-9.31419-12.976454-9.162649s-10.954924,4.145198-12.486745,9.819301c-.23151-.034318-.465124-.052518-.699157-.054469-2.596864,0-4.916791,2.095535-4.99397,5.074675-.005306.168725.057727.33245.174817.454073s.27832.190847.447159.191987h38.756242c.179661-.001009.350198-.07927.468097-.214812s.171755-.315255.147826-.493282c-.441117-3.397833-3.336027-5.940492-6.763048-5.940124Z'
              transform='translate(0,0)'
              fill='#fff'
              stroke='#000'
            />
          </g>
          <g id='eUbxc2KBHAG12_to' transform='translate(589.954996,-52.830984)'>
            <path
              d='M143.283934,194.703115c-6.460432-17.639128-24.643369-28.102589-43.139981-24.825114s-31.977429,19.351536-31.983953,38.136565c.000593,1.466736.085419,2.932227.254057,4.389236.150981,1.307765,1.257567,2.295084,2.573997,2.296576h94.204938c1.134697.014809,2.141616-.724701,2.467026-1.811855c2.757853-9.918402-5.415422-25.295769-24.376084-18.185408Z'
              transform='translate(0,0)'
              fill='#fff'
              stroke='#000'
            />
          </g>
        </g>
        <g id='eUbxc2KBHAG13_to' transform='translate(230.26124,42.040123)'>
          <g transform='translate(-201.955305,-185.430107)'>
            <path
              d='M88.940698,194.665284c-.645567-10.621595-9.037246-19.133283-19.647416-19.928394s-20.176425,6.370837-22.397446,16.777613c-4.17191-1.520089-8.838797-.680026-12.218951,2.199472s-4.951754,7.353901-4.114799,11.714984c.1551.760043.826457,1.303945,1.60205,1.297907h66.543249c.447953.001259.876653-.182035,1.18526-.506768s.469877-.762237.445878-1.209602c-.181238-3.325327-1.713925-10.345212-11.397825-10.345212Z'
              transform='translate(-36.52174 39.51805)'
              fill='#fff'
              stroke='#000'
            />
          </g>
        </g>
        <rect
          width='100'
          height='120'
          rx='0'
          ry='0'
          transform='translate(177.5 136)'
          fill='#fff'
          stroke='#000'
        />
        <rect
          width='120'
          height='80'
          rx='0'
          ry='0'
          transform='translate(277.5 176)'
          fill='#264653'
          stroke='#000'
        />
        <circle
          r='21.25'
          transform='translate(227.5 169.75)'
          fill='#2a9d8f'
          stroke='#000'
        />
        <g id='eUbxc2KBHAG18_ts' transform='translate(227.5,169.75) scale(1,1)'>
          <path
            d='M48.5,38.5c-8.72381,3.466667-11.533333,6.27619-15,15-3.466667-8.72381-6.27619-11.533333-15-15c8.72381-3.466667,11.533333-6.27619,15-15c3.466667,8.72381,6.27619,11.533333,15,15Z'
            transform='translate(-33.5,-38.5)'
            fill='#e9c46a'
            stroke='#000'
          />
        </g>
        <rect
          width='30'
          height='46'
          rx='0'
          ry='0'
          transform='translate(212.5 210)'
          fill='#e76f51'
          stroke='#000'
        />
        <circle
          r='4.454218'
          transform='translate(227.5 220.454218)'
          fill='#e9c46a'
          stroke='#000'
        />
        <g>
          <rect
            width='20'
            height='20'
            rx='0'
            ry='0'
            transform='translate(285.41936 184.75)'
            fill='#e9c46a'
            stroke='#000'
          />
          <rect
            width='20'
            height='20'
            rx='0'
            ry='0'
            transform='translate(341.215767 185.265289)'
            fill='#e9c46a'
            stroke='#000'
          />
          <rect
            width='20'
            height='20'
            rx='0'
            ry='0'
            transform='translate(369.58064 184.75)'
            fill='#e9c46a'
            stroke='#000'
          />
          <rect
            width='20'
            height='20'
            rx='0'
            ry='0'
            transform='translate(369.58064 213)'
            fill='#e9c46a'
            stroke='#000'
          />
          <rect
            width='20'
            height='20'
            rx='0'
            ry='0'
            transform='translate(341.731056 213)'
            fill='#e9c46a'
            stroke='#000'
          />
          <rect
            width='20'
            height='20'
            rx='0'
            ry='0'
            transform='translate(313.413186 185.265289)'
            fill='#e9c46a'
            stroke='#000'
          />
          <rect
            width='20'
            height='20'
            rx='0'
            ry='0'
            transform='translate(285.41936 213)'
            fill='#e9c46a'
            stroke='#000'
          />
          <rect
            width='20'
            height='20'
            rx='0'
            ry='0'
            transform='translate(313.928475 213)'
            fill='#e9c46a'
            stroke='#000'
          />
        </g>
        <g transform='translate(367.912086 10.713658)'>
          <path
            d='M88.940698,194.665284c-.645567-10.621595-9.037246-19.133283-19.647416-19.928394s-20.176425,6.370837-22.397446,16.777613c-4.17191-1.520089-8.838797-.680026-12.218951,2.199472s-4.951754,7.353901-4.114799,11.714984c.1551.760043.826457,1.303945,1.60205,1.297907h66.543249c.447953.001259.876653-.182035,1.18526-.506768s.469877-.762237.445878-1.209602c-.181238-3.325327-1.713925-10.345212-11.397825-10.345212Z'
            transform='translate(-36.006452 39.51805)'
            fill='#2a9d8f'
            stroke='#000'
          />
        </g>
        <path
          d='M34,20.6c16.568543,0,30,29.101491,30,65s-13.431457,65-30,65Z'
          transform='matrix(0-1 1 0 141.9 170)'
          fill='#f4a261'
          stroke='#000'
        />
      </svg>
        </animated.div>
      </animated.div>

      <animated.div
        style={animatedStyles}
        className='lg:row-span-3 lg:col-span-3'
      >
        <animated.div
          style={trails[4]}
          className='w-full h-full lg:flex justify-center items-center p-4 gap-5 bg-[#2A9D8F] border border-black'
        >
          {/* GPA or achievement display */}
          <div className='text-white text-center'>
                      <svg viewBox="0 0 120 120" className="w-24 h-50 mt-4 ml-auto">
  {/* Cap board */}
  <path
    d="M60 20L10 45l50 25 50-25-50-25z"
    fill="#8B2332"
    stroke="#000"
    strokeWidth="2"
  />

  {/* Under cap */}
  <path
    d="M30 60v15c0 6 12 12 30 12s30-6 30-12V60"
    fill="#E9C46A"
    stroke="#000"
    strokeWidth="2"
  />

  {/* Tassel group */}
  <g transform="translate(60,45)">
    <line x1="0" y1="0" x2="0" y2="30" stroke="#000" strokeWidth="2">
      {/* Swing line left-right */}
      <animateTransform 
        attributeName="transform" 
        type="rotate" 
        values="-15 0 0;15 0 0;-15 0 0" 
        dur="3s" 
        repeatCount="indefinite" />
    </line>
    <circle cx="0" cy="30" r="4" fill="#000">
      {/* Swing the bottom circle too */}
      <animateTransform 
        attributeName="transform" 
        type="rotate" 
        values="-15 0 -30;15 0 -30;-15 0 -30" 
        dur="3s" 
        repeatCount="indefinite" />
    </circle>
  </g>

  {/* Flying bits of knowledge */}
  <text x="10" y="15" fill="#2A9D8F" fontSize="8" opacity="0.7">ABC</text>
  <text x="100" y="15" fill="#2A9D8F" fontSize="8" opacity="0.7">123</text>
  <text x="15" y="110" fill="#2A9D8F" fontSize="8" opacity="0.7">XYZ</text>
</svg>
          </div>
        </animated.div>
      </animated.div>
    </animated.div>
  )
}