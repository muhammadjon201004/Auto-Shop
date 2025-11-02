import React, { useState } from 'react'
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import './Carusel.css'
const responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 3000 },
    items: 1
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 1
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 1
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1
  }
};





export default function Carusel() {
  const sellInfo = [
    {
      main: "Оригинальные автомасла со скидкой 15%",
      text: "Акция действует с 1 по 30 декабря 2025 года. Количество товара ограничено.",
    },
    {
      main: "Сезонная проверка автомобиля бесплатно",
      text: "Пройдите диагностику перед зимой и убедитесь, что ваш автомобиль в полной готовности.",
    },
    {
      main: "Скидка 10% на комплект зимних шин",
      text: "Акция действует до конца ноября. Количество комплектов ограничено.",
    },
    {
      main: "Бесплатная доставка при заказе от 5000 ₽",
      text: "Доставим ваш заказ в течение 2 дней по всей России.",
    },
  ];

  const images = {
    img1: 'img/2.png',
    img2: 'img/2.png',
    img3: 'img/2.png',
    img4: 'img/2.png',
  }
  const [currentSlide, setCurrentSlide] = useState(0);
  console.log(currentSlide);

  return (
    <div className='carusel'>

      <Carousel responsive={responsive} autoPlay={true} customTransition="all 1s ease-in-out" autoPlaySpeed={5000} infinite={true} afterChange={(prev, { currentSlide: newSlide }) => {
        setCurrentSlide(newSlide);
        console.log(newSlide);
      }}>
        {sellInfo.map((item, index) => (<div key={index} style={{ backgroundImage: `url(${images.img1})`, backgroundSize: "cover", backgroundPosition: "center", width: "90%", height: "500px", justifyContent: "center", margin: "0 auto", borderRadius: "50px" }} className='images'>
          <h1>{item.main}</h1>
          <h3>{item.text}</h3>
          <div className='container-for-index'>
            <div className={currentSlide === 3 | 0 ? "index-active" : "index"}></div>
            <div className={currentSlide === 4 ? "index-active" : "index"}></div>
            <div className={currentSlide === 5 ? "index-active" : "index"}></div>
            <div className={currentSlide === 6 ? "index-active" : "index"}></div>
          </div>
        </div>
        ))}
      </Carousel>
    </div>
  )
}
