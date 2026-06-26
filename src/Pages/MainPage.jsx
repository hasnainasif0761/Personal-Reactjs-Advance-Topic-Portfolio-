import Navbar from "../components/Navbar"
import HeroSection from '../Pages/HeroSection'
import About from '../Pages/About'
import Resuma from '../Pages/Resuma'
import Project from '../Pages/Project'
import Contact from '../Pages/Contact'
import { useEffect, useRef, useState } from "react"
import LocomotiveScroll from "locomotive-scroll"
import 'locomotive-scroll/dist/locomotive-scroll.css'
import MovingBall from "../components/MovingBall"
import Loader from "../components/PageLoader"

function MainPage() {
  const scrollRef = useRef(null);
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const scroll = new LocomotiveScroll({
      el: scrollRef.current,
      smooth: true,
      lerp: 0.08,
      smartphone: { smooth: true },
      tablet: { smooth: true }
    })

    setTimeout(() => scroll.update, 1000);

    return () => scroll.destroy()

  }, [])

  useEffect(() => {
    const loader = setTimeout(() => {
      setLoading(false)
    },2000)
    return () => {
      clearTimeout(loader)
    }
  })

  // Pahla Loader Dekha Raha ha Pher Portfolio Aye ga
  if (loading) {
    return (
      <>
        <Loader />
      </>
    )
  }

  return (
    <div data-scroll-container ref={scrollRef}>
      <div data-scroll-section>
        <MovingBall />
        <Navbar />
        <HeroSection />
      </div>
      <div data-scroll-section>
        <About />
      </div>
      <div data-scroll-section>
        <Resuma />
      </div>
      <div data-scroll-section>
        <Project />
      </div>
      <div data-scroll-section>
        {/* <Contact /> */}
      </div>
    </div>
  )
}

export default MainPage