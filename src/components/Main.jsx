import React from 'react'
import "./main.css"
import { MdOutlineShoppingCart } from 'react-icons/md';
import { IoStarOutline } from 'react-icons/io5';


const beckendInfo = [{
  id: Math.floor(Math.random() * 1000000),
  img: "img/image18.png",
  articule: Math.floor(Math.random() * 1000000),
  stars: 1,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: false
},
{
  id: Math.floor(Math.random() * 1000000),
  img: "img/image 79.png",
  articule: Math.floor(Math.random() * 1000000),
  stars: 1,
  people: Math.floor(Math.random() * 100),
  name: "Mobil SUPER 3000 X1 5W-40, 1 л. Масло моторное.",
  maney: 2334,
  promotion: false,
  percent: 0.90,
  InShope: false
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
  InShope: false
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
  InShope: false
},
]

export default function Main() {
  return (
    <div>
      <div className='container-product-cart'>
        {beckendInfo.map((item, index) => (
          <div className='product-cart'>
            <div className="image-container">
              <img src={item.img} alt="" />
            </div>
            <div className="publication-info">
              <div>Артикул: {item.articule}</div>
              <div className='stars'>
                <IoStarOutline />
                <IoStarOutline />
                <IoStarOutline />
                <IoStarOutline />
                <IoStarOutline />
              </div>
              <div>
                ({item.people})
              </div>
            </div>
            <div className="name-info"></div>
            <div className="card-info">
              <div className="">{item.name}</div>
              <div className="">
                <MdOutlineShoppingCart />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
