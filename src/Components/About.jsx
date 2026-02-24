import React from 'react'
import aboutpagevideo from "../assets/aboutpagevideo.mp4"

const About = () => {
  return (
    <div>
      <video 
        src={aboutpagevideo}
        autoPlay
        muted
        loop
        playsInline
        style={{ width: "100%", borderRadius: "10px" }}
      />
    </div>
  )
}

export default About
