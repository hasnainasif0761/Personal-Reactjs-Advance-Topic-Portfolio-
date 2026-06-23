import React from 'react';

const Loader = () => {
  return (
    <>
      <style>{`
        @keyframes spin988 {
          0% {
            transform: scale(1) rotate(0deg);
          }
          20%, 25% {
            transform: scale(1.3) rotate(90deg);
          }
          45%, 50% {
            transform: scale(1) rotate(180deg);
          }
          70%, 75% {
            transform: scale(1.3) rotate(270deg);
          }
          95%, 100% {
            transform: scale(1) rotate(360deg);
          }
        }
        .animate-spin988 {
          animation: spin988 2s linear infinite;
        }
      `}</style>
      <div className='w-full h-screen bg-[#0A101e] flex justify-center items-center '>
      <div className="relative w-12 h-12 animate-spin988">
        <div className="absolute top-0 left-0 w-[1.2rem] h-[1.2rem] bg-white rounded-full" />
        <div className="absolute bottom-0 left-0 w-[1.2rem] h-[1.2rem] bg-yellow-300 rounded-full" />
        <div className="absolute top-0 right-0 w-[1.2rem] h-[1.2rem] bg-white rounded-full" />
        <div className="absolute bottom-0 right-0 w-[1.2rem] h-[1.2rem] bg-yellow-300 rounded-full" />
      </div>
      </div>
    </>
  );
}

export default Loader;