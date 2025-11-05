import React, { useState } from 'react'
import "./main.css"
import { MdOutlineShoppingCart } from 'react-icons/md';
import { IoStar } from 'react-icons/io5';



export default function Main() {
  const [beckendInfo, setBeckenInfo] = useState([
  {
  id: Math.floor(Math.random() * 1000000),
  img: "img/image18.png",
  articule: Math.floor(Math.random() * 1000000),
  stars: 3,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: false,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  img: "img/image 79.png",
  articule: Math.floor(Math.random() * 1000000),
  stars: 4,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: false,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  articule: Math.floor(Math.random() * 1000000),
  img: "img/image 81.png",
  stars: 1,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: false,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  articule: Math.floor(Math.random() * 1000000),
  img: "img/image 80.png",
  stars: 1,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: true,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  img: "img/image18.png",
  articule: Math.floor(Math.random() * 1000000),
  stars: 3,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: false,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  img: "img/image 79.png",
  articule: Math.floor(Math.random() * 1000000),
  stars: 4,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: false,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  articule: Math.floor(Math.random() * 1000000),
  img: "img/image 81.png",
  stars: 1,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: false,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  articule: Math.floor(Math.random() * 1000000),
  img: "img/image 80.png",
  stars: 1,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: true,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  img: "img/image18.png",
  articule: Math.floor(Math.random() * 1000000),
  stars: 3,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: false,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  img: "img/image 79.png",
  articule: Math.floor(Math.random() * 1000000),
  stars: 4,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: false,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  articule: Math.floor(Math.random() * 1000000),
  img: "img/image 81.png",
  stars: 1,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: false,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  articule: Math.floor(Math.random() * 1000000),
  img: "img/image 80.png",
  stars: 1,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: true,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  img: "img/image18.png",
  articule: Math.floor(Math.random() * 1000000),
  stars: 3,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: false,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  img: "img/image 79.png",
  articule: Math.floor(Math.random() * 1000000),
  stars: 4,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: false,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  articule: Math.floor(Math.random() * 1000000),
  img: "img/image 81.png",
  stars: 1,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: false,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  articule: Math.floor(Math.random() * 1000000),
  img: "img/image 80.png",
  stars: 1,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: true,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  img: "img/image18.png",
  articule: Math.floor(Math.random() * 1000000),
  stars: 3,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: false,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  img: "img/image 79.png",
  articule: Math.floor(Math.random() * 1000000),
  stars: 4,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: false,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  articule: Math.floor(Math.random() * 1000000),
  img: "img/image 81.png",
  stars: 1,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: false,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  articule: Math.floor(Math.random() * 1000000),
  img: "img/image 80.png",
  stars: 1,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: true,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  img: "img/image18.png",
  articule: Math.floor(Math.random() * 1000000),
  stars: 3,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: false,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  img: "img/image 79.png",
  articule: Math.floor(Math.random() * 1000000),
  stars: 4,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: false,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  articule: Math.floor(Math.random() * 1000000),
  img: "img/image 81.png",
  stars: 1,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: false,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  articule: Math.floor(Math.random() * 1000000),
  img: "img/image 80.png",
  stars: 1,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: true,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  img: "img/image18.png",
  articule: Math.floor(Math.random() * 1000000),
  stars: 3,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: false,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  img: "img/image 79.png",
  articule: Math.floor(Math.random() * 1000000),
  stars: 4,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: false,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  articule: Math.floor(Math.random() * 1000000),
  img: "img/image 81.png",
  stars: 1,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: false,
  classCart: "oil",
},
{
  id: Math.floor(Math.random() * 1000000),
  articule: Math.floor(Math.random() * 1000000),
  img: "img/image 80.png",
  stars: 1,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: true,
  classCart: "oil",
},
])

function Shopping(id) {
  setBeckenInfo(pref => 
    pref.map(item => item.id === id ? {...item, InShope: pref => !pref} : item)
    )
  }

  return (
    <div className='main-conteiner'>
      <div className='container-product-cart'>
        {beckendInfo.map((item, index) => (
          <div className='product-cart' key={index}>
            <div className="image-container">
              <img src={item.img} alt="" />
            </div>
            <div className="publication-info">
              <div>Артикул: {item.articule}</div>
              <div className='stars'>
                <IoStar style={{ color: item.stars >= 1 ? "yellow" : "grey" }} />
                <IoStar style={{ color: item.stars >= 2 ? "yellow" : "grey" }} />
                <IoStar style={{ color: item.stars >= 3 ? "yellow" : "grey" }} />
                <IoStar style={{ color: item.stars >= 4 ? "yellow" : "grey" }} />
                <IoStar style={{ color: item.stars === 5 ? "yellow" : "grey" }} />
                <div>
                  ({item.people})
                </div>
              </div>

            </div>
            <div className="name-info">
              <div className="name-product">{item.name}</div></div>
            <div className="card-info">

              <div className='sum'>
                <div>{item.maney}  ₽</div>
              </div>
              <div className="con-bag" style={{background: item.InShope ? "#6B59CC" : "white"}}>
                <MdOutlineShoppingCart className='bag' style={{color: item.InShope ? "white" : "#6B59CC" }} onClick={() => Shopping(item.id)}/>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
