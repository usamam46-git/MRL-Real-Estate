import React from 'react'
import Navbar from '../components/Navbar'
import Slider from '../components/Slider'
import Projects from '../components/Projects'
import Video from '../components/Video'
import Request from '../components/Request'
import LogoMarquee from '../components/LogoMarquee'
import Footer from '../components/Footer'


const Home = () => {
  return (
    <div>
      <Navbar />
      <Slider />
      <Projects />
      <Video />
      <Request />
      <LogoMarquee />
      <Footer />
    </div>
  )
}

export default Home
