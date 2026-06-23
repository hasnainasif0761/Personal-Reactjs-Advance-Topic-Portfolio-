import React from 'react'

function ComHead({title}) {
    return (
        <>
            <div className="relative mt-10 text-center px-4">
                <h1 className="absolute md:w-[700px] uppercase w-full md:flex hidden  top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 md:text-[50px] text-[10px] md:text-[120px] font-[700] text-white/5 tracking-[8px] select-none">
                    {title}
                </h1>
                <h2 className="relative z-10 text-4xl md:text-5xl uppercase font-bold lg:mt-[30px] sm:mt-5 text-[#d4af37] tracking-[4px]">
                    {title}
                </h2>
                <div className="flex justify-center mt-4 mb-5">
                    <span className="w-16 h-0.5 bg-[#3a3d4f]"></span>
                    <span className="w-16 h-0.5 bg-[#d4af37]"></span>
                    <span className="w-16 h-0.5 bg-[#3a3d4f]"></span>
                </div>
            </div>
        </>
    )
}

export default ComHead