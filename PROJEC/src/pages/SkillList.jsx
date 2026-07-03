import React from 'react'
import SlickSlider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
function SkillList() {
  const settings = {
    dots: false,
    arrows: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1
  };
  return (
    <div>
      <h2>My Skills</h2>
      <SlickSlider {...settings}>
        <div>
          <h3>HTML</h3>
        </div>
        <div>
          <h3>CSS</h3>
        </div>
        <div>
          <h3>JavaScript</h3>
        </div>
        <div>
          <h3>React</h3>
        </div>
      </SlickSlider>
        </div>
  )
}

export default SkillList