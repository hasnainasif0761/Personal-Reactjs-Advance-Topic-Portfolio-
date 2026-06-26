import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Loader from '../components/PageLoader'
import { FaArrowLeft } from "react-icons/fa6";
// import Card from '../components/Card';


function ViewProject() {

  const [loader,setLoader] = useState(true)

  useEffect(()=>{
    setTimeout(()=>{
      setLoader(false)
    },[2000])
  },[])

  if(loader){
    return(
      <Loader/>
    )
  }

  return (
    <div className='w-full h-screen bg-[#0a101e] pt-10'>
        <div className='max-w-[1200px] w-full border h-auto py-2 mx-auto'>
            <div className='w-full h-[70px] border flex justify-between items-center px-3'>
            <h1 className='text-white text-[30px] font-medium tracking-wide'>View Projects</h1>
            <Link to={'/'}>
               <button className='border px-8 py-[10px] rounded-md text-md font-medium bg-yellow-500 hover:bg-yellow-500/80 transition-all duration-300 text-white border-none outline-none active:scale-95 cursor-pointer flex items-center justify-center gap-2 group '><FaArrowLeft className='group-hover:mr-1' /> Go to Home</button>
            </Link>
            </div>
            <div className='border border-white w-full'>
                {/* <Card/> */}
            </div>
        </div>
    </div>
  )
}
export default ViewProject
