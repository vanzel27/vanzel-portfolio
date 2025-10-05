import { useEffect, useState } from "react"
import { useTrail, animated, easings } from "@react-spring/web"
import { GRIDS } from "../constants"

export default function ProjectsGrid({ setCurrentGrid, animatedStyles }) {
  const [nameIdx, setNameIdx] = useState(0)
  const name = "Projects".split("")

  const [subheadingIdx, setSubheadingIdx] = useState(0)
  const subheading =
    "Here are a few personal projects I've worked on over the years".split("")

  // Projects
  const [aiIdx, setAiIdx] = useState(0)
  const ai = "AI Recipe Generator".split("")
  const [aiDescIdx, setAiDescIdx] = useState(0)
  const aiDesc = "Integrated OpenAI API and Firebase backend to automate recipes and handle 1K+ concurrent users.".split("")

  const [rentalIdx, setRentalIdx] = useState(0)
  const rental = "RentalCar System".split("")
  const [rentalDescIdx, setRentalDescIdx] = useState(0)
  const rentalDesc = "Developed car rental platform automating bookings, returns, and inventory management.".split("")

  const [blogIdx, setBlogIdx] = useState(0)
  const blog = "Blogging Website".split("")
  const [blogDescIdx, setBlogDescIdx] = useState(0)
  const blogDesc = "Built real-time blogging platform leveraging OpenAI and Google Maps/Yelp APIs for engagement.".split("")

  const [plagiarismIdx, setPlagiarismIdx] = useState(0)
  const plagiarism = "College Project Plagiarism System".split("")
  const [plagiarismDescIdx, setPlagiarismDescIdx] = useState(0)
  const plagiarismDesc = "Built system using LSTM & RNN to detect plagiarism in assignments.".split("")

  const [portfolioIdx, setPortfolioIdx] = useState(0)
  const portfolio = "Portfolio Dashboard".split("")
  const [portfolioDescIdx, setPortfolioDescIdx] = useState(0)
  const portfolioDesc = "Built interactive dashboards using React, Chart.js, and Firebase to visualize key metrics.".split("")

  useEffect(() => {
    const id = setInterval(() => {
      if (nameIdx < name.length) setNameIdx((prev) => prev + 1)
      else if (subheadingIdx < subheading.length) setSubheadingIdx((prev) => prev + 1)
      else if (aiIdx < ai.length) setAiIdx((prev) => prev + 1)
      else if (aiDescIdx < aiDesc.length) setAiDescIdx((prev) => prev + 1)
      else if (rentalIdx < rental.length) setRentalIdx((prev) => prev + 1)
      else if (rentalDescIdx < rentalDesc.length) setRentalDescIdx((prev) => prev + 1)
      else if (blogIdx < blog.length) setBlogIdx((prev) => prev + 1)
      else if (blogDescIdx < blogDesc.length) setBlogDescIdx((prev) => prev + 1)
      else if (plagiarismIdx < plagiarism.length) setPlagiarismIdx((prev) => prev + 1)
      else if (plagiarismDescIdx < plagiarismDesc.length) setPlagiarismDescIdx((prev) => prev + 1)
      else if (portfolioIdx < portfolio.length) setPortfolioIdx((prev) => prev + 1)
      else if (portfolioDescIdx < portfolioDesc.length) setPortfolioDescIdx((prev) => prev + 1)
    }, 40)

    return () => clearInterval(id)
  }, [
    nameIdx,
    subheadingIdx,
    aiIdx,
    aiDescIdx,
    rentalIdx,
    rentalDescIdx,
    blogIdx,
    blogDescIdx,
    plagiarismIdx,
    plagiarismDescIdx,
    portfolioIdx,
    portfolioDescIdx,
  ])

  const trails = useTrail(7, {
    from: { scale: 0 },
    to: { scale: 1 },
    leave: { scale: 1 },
    config: { easing: easings.easeInBack, delay: 300 },
  })

  return (
    <animated.div className='grid grid-cols-1 lg:grid-cols-9 lg:grid-rows-9 w-screen lg:h-screen p-5 gap-5 bg-stone-200'>
      
      {/* AI Recipe Generator */}
      <animated.div style={animatedStyles} className='row-start-4 lg:row-span-3 lg:col-span-5'>
        <animated.div
          style={trails[1]}
          className='w-full h-full bg-[#2A9D8F] border border-black p-5 text-white flex flex-col justify-center gap-3'
        >
          <div className='border border-white bg-[#F2E8CF] w-fit px-4 py-2'>
            <span className='text-lg font-bold text-[#2A9D8F]'>
              {ai.slice(0, aiIdx).join("")}
              {aiIdx < ai.length && <span className='inline-block w-3 h-0.5 bg-[#BC4749] animate-pulse ml-1'></span>}
            </span>
          </div>
          <div className='border border-white bg-[#F2E8CF] w-fit px-4 py-2'>
            <span className='text-sm text-[#2A9D8F]'>
              {aiDesc.slice(0, aiDescIdx).join("")}
              {aiDescIdx < aiDesc.length && <span className='inline-block w-2 h-0.5 bg-[#BC4749] animate-pulse ml-1'></span>}
            </span>
          </div>
        </animated.div>
      </animated.div>

      {/* RentalCar System */}
      <animated.div style={animatedStyles} className='lg:row-span-3 lg:col-span-4'>
        <animated.div
          style={trails[3]}
          className='w-full h-full bg-[#F4A261] border border-black p-5 text-white flex flex-col justify-center gap-3'
        >
          <div className='border border-white bg-[#F2E8CF] w-fit px-4 py-2'>
            <span className='text-lg font-bold text-[#2A9D8F]'>
              {rental.slice(0, rentalIdx).join("")}
              {rentalIdx < rental.length && <span className='inline-block w-3 h-0.5 bg-[#BC4749] animate-pulse ml-1'></span>}
            </span>
          </div>
          <div className='border border-white bg-[#F2E8CF] w-fit px-4 py-2'>
            <span className='text-sm text-[#2A9D8F]'>
              {rentalDesc.slice(0, rentalDescIdx).join("")}
              {rentalDescIdx < rentalDesc.length && <span className='inline-block w-2 h-0.5 bg-[#BC4749] animate-pulse ml-1'></span>}
            </span>
          </div>
        </animated.div>
      </animated.div>

      {/* Blogging Website */}
      <animated.div style={animatedStyles} className='lg:col-span-3 lg:row-span-6'>
        <animated.div
          style={trails[2]}
          className='w-full h-full bg-[#9ad1ea] border border-neutral-900 p-5 flex flex-col justify-center gap-3'
        >
          <div className='border border-white bg-[#F2E8CF] w-fit px-4 py-2'>
            <span className='text-lg font-bold text-[#2A9D8F]'>
              {blog.slice(0, blogIdx).join("")}
              {blogIdx < blog.length && <span className='inline-block w-3 h-0.5 bg-[#BC4749] animate-pulse ml-1'></span>}
            </span>
          </div>
          <div className='border border-white bg-[#F2E8CF] w-fit px-4 py-2'>
            <span className='text-sm text-[#2A9D8F]'>
              {blogDesc.slice(0, blogDescIdx).join("")}
              {blogDescIdx < blogDesc.length && <span className='inline-block w-2 h-0.5 bg-[#BC4749] animate-pulse ml-1'></span>}
            </span>
          </div>
        </animated.div>
      </animated.div>

      {/* Header */}
      <animated.div style={animatedStyles} onClick={() => setCurrentGrid(GRIDS[0])} className='row-start-1 lg:col-span-3 lg:row-span-3'>
        <animated.div
          style={trails[0]}
          className='w-full h-full p-10 bg-[#E9C46A] border border-black flex flex-col items-center justify-center gap-3'
        >
          <div className='border border-neutral-900 bg-[#F2E8CF] w-fit px-5 py-3'>
            <span className='text-5xl font-bold text-[#BC4749]'>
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

      {/* College Project Plagiarism System */}
      <animated.div style={animatedStyles} className='lg:row-span-3 lg:col-span-3'>
        <animated.div
          style={trails[4]}
          className='w-full h-full p-10 bg-[#2A9D8F] border border-black flex flex-col items-center justify-center gap-3'
        >
          <div className='border border-white bg-[#F2E8CF] w-fit px-4 py-2'>
            <span className='text-lg font-bold text-[#2A9D8F]'>
              {plagiarism.slice(0, plagiarismIdx).join("")}
              {plagiarismIdx < plagiarism.length && <span className='inline-block w-3 h-0.5 bg-[#BC4749] animate-pulse ml-1'></span>}
            </span>
          </div>
          <div className='border border-white bg-[#F2E8CF] w-fit px-4 py-2'>
            <span className='text-sm text-[#2A9D8F]'>
              {plagiarismDesc.slice(0, plagiarismDescIdx).join("")}
              {plagiarismDescIdx < plagiarismDesc.length && <span className='inline-block w-2 h-0.5 bg-[#BC4749] animate-pulse ml-1'></span>}
            </span>
          </div>
        </animated.div>
      </animated.div>

     {/* Portfolio Dashboard Project */}
<animated.div style={animatedStyles} className='lg:row-span-3 lg:col-span-2'>
  <animated.div
    style={trails[5]}
    className='w-full h-full p-5 bg-[#F4A261] border border-black flex flex-col justify-center gap-3'
  >
    <div className='border border-white bg-[#F2E8CF] w-fit px-4 py-2'>
  <span className='text-lg font-bold text-[#2A9D8F]'>
    {portfolio.slice(0, portfolioIdx).join("")}
    {portfolioIdx < portfolio.length && <span className='inline-block w-3 h-0.5 bg-[#BC4749] animate-pulse ml-1'></span>}
  </span>
</div>
<div className='border border-white bg-[#F2E8CF] w-fit px-4 py-2'>
  <span className='text-sm text-[#2A9D8F]'>
    {portfolioDesc.slice(0, portfolioDescIdx).join("")}
    {portfolioDescIdx < portfolioDesc.length && <span className='inline-block w-2 h-0.5 bg-[#BC4749] animate-pulse ml-1'></span>}
  </span>
</div>
  </animated.div>
</animated.div>

{/* Project SVG Animation */}
<animated.div style={animatedStyles} className='lg:row-span-3 lg:col-span-4'>
  <animated.div
    style={trails[6]}
    className='w-full h-full relative bg-[#9ad1ea] border border-black flex items-center justify-center p-5'
  >
    <svg
      viewBox="0 0 250 200"
      className="block w-full h-full"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Board Background */}
      <rect x="10" y="10" width="230" height="180" rx="10" fill="#fffbf0" stroke="#333" strokeWidth="2" />

      {/* Sticky Notes with Bounce */}
      <rect x="20" y="20" width="50" height="30" rx="3" fill="#fff8b0">
        <animateTransform 
          attributeName="transform" 
          type="translate" 
          values="0,0;0,-4;0,0" 
          dur="1.5s" 
          repeatCount="indefinite"
          keySplines="0.42 0 0.58 1;0.42 0 0.58 1"
          calcMode="spline"
        />
      </rect>
      <rect x="80" y="20" width="50" height="30" rx="3" fill="#a0e7e5">
        <animateTransform 
          attributeName="transform" 
          type="translate" 
          values="0,0;0,4;0,0" 
          dur="1.5s" 
          begin="0.3s" 
          repeatCount="indefinite"
          keySplines="0.42 0 0.58 1;0.42 0 0.58 1"
          calcMode="spline"
        />
      </rect>
      <rect x="140" y="20" width="50" height="30" rx="3" fill="#ffaeae">
        <animateTransform 
          attributeName="transform" 
          type="translate" 
          values="0,0;0,-3;0,0" 
          dur="1.5s" 
          begin="0.6s" 
          repeatCount="indefinite"
          keySplines="0.42 0 0.58 1;0.42 0 0.58 1"
          calcMode="spline"
        />
      </rect>

      {/* To-Do List Lines */}
      <line x1="30" y1="70" x2="80" y2="70" stroke="#333" strokeWidth="1.5"/>
      <line x1="30" y1="85" x2="85" y2="85" stroke="#333" strokeWidth="1.5"/>
      <line x1="30" y1="100" x2="80" y2="100" stroke="#333" strokeWidth="1.5"/>
      <line x1="30" y1="115" x2="85" y2="115" stroke="#333" strokeWidth="1.5"/>

      {/* Checkboxes */}
      <rect x="20" y="66" width="8" height="8" fill="#28a745" rx="1"/>
      <rect x="20" y="81" width="8" height="8" fill="#ffcd00" rx="1"/>
      <rect x="20" y="96" width="8" height="8" fill="#dc3545" rx="1"/>
      <rect x="20" y="111" width="8" height="8" fill="#007bff" rx="1"/>
    </svg>
  </animated.div>
</animated.div>
    </animated.div>
  )
}
