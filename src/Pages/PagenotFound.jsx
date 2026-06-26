import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white font-sans">
      {/* 404 with glitch outline effect */}
      <div className="relative">
        <h1 className="text-9xl md:text-[12rem] font-bold select-none opacity-10 text-[#ff2d75] blur-[1px] absolute inset-0 translate-x-1 translate-y-1">
          404
        </h1>
        <h1 className="text-9xl md:text-[12rem] font-bold select-none opacity-10 text-[#4b3dff] blur-[1px] absolute inset-0 -translate-x-1 -translate-y-1">
          404
        </h1>
        <h1 className="text-9xl md:text-[12rem] font-bold relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-[#4b3dff] to-[#ff2d75]">
          404
        </h1>
      </div>

      {/* PAGE NOT FOUND text */}
      <p className="text-xl md:text-2xl tracking-[0.3em] font-light mt-4 mb-8">
        PAGE NOT FOUND
      </p>

      {/* HOMEPAGE Button */}
      <Link
        to="/"
        className="border border-[#ff2d75] text-[#ff2d75] px-8 py-2 text-sm tracking-widest hover:bg-[#ff2d75] hover:text-black transition-all duration-300"
      >
        HOMEPAGE
      </Link>
    </div>
  )
}

export default NotFound
