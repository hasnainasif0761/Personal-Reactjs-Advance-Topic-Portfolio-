import React from 'react'
import ComHead from '../components/ComHead'

function About() {
  return (
    <div id="about" className='w-full pt-10 pb-16 bg-[#0A101e] flex flex-col items-center'>
      
      {/* Heading Section */}
      <ComHead title="About me" />

      {/* Main Content */}
      <div className="w-full max-w-7xl mx-auto mt-10 px-4 md:px-8">
        <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-center md:items-start">

          {/* Left Side - Image */}
          <div className='md:w-[45%] w-full flex justify-center md:justify-end'>
            <div className='w-full max-w-[380px] md:w-[85%] aspect-[4/5] border-2 border-[#d4af37]/20 rounded-xl overflow-hidden'>
              <img 
                src="/user_image.png" 
                alt="Huzaifa Asif" 
                className='w-full h-full object-cover' 
              />
            </div>
          </div>

          {/* Right Side - Info */}
          <div className='md:w-[55%] w-full'>
            <div className='space-y-6'>
              <h1 className='text-3xl md:text-[35px] font-semibold text-white'>
                Hi, There! I'm Huzaifa Asif
              </h1>
              
              <p className='text-2xl md:text-[25px] text-yellow-400'>Frontend Developer</p>

              <p className='text-[17px] md:text-[20px] text-gray-400 leading-relaxed tracking-wide'>
                I am a passionate Front-End Developer focused on creating modern, responsive, and user-friendly websites.
                I build clean and interactive web experiences using HTML, CSS, JavaScript, and Tailwind CSS.
              </p>

              {/* Personal Info */}
              <div className='space-y-4 text-[17px] md:text-[19px] text-gray-400'>
                <p><span className='inline-block w-24'>Birthday</span> : October 30, 2008</p>
                <p><span className='inline-block w-24'>Phone</span> : +923171325641</p>
                <p><span className='inline-block w-24'>Email</span> : huz07610761@gmail.com</p>
                <p><span className='inline-block w-24'>From</span> : Korangi no.2/3, Karachi</p>
                <p><span className='inline-block w-24'>Country</span> : Pakistan</p>
                <p><span className='inline-block w-24'>Language</span> : English & Urdu</p>
              </div>

              {/* Download CV Button */}
              <a 
                href="/main_inpotant.pdf" 
                download="Huzaifa-Asif-CV.pdf"
                className="inline-block mt-4 bg-yellow-400 hover:bg-yellow-500 text-black text-[18px] px-8 py-3.5 font-medium rounded-full transition-all duration-300 shadow-lg shadow-yellow-400/50 hover:shadow-xl"
              >
                Download CV
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default About