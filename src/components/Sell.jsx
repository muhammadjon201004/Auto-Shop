import React, { useState } from 'react'
import "./Sell.css"
import { FaArrowRight } from 'react-icons/fa';
export default function Sell() {


  const [products, setProducts] = useState(0);
  const [price, setPrice] = useState(0);
  return (
    <div>

      <h1 className='bag-for-shopping'>Корзина</h1>
      <div className="your-products">
        <div className="products"></div>
        <div className="summ">
          <div className='your-older'>Ваш заказ</div>
          <div className='line-res'></div>
          <div className='text-products'>
            <div>{products === 1 ? "Товар" : "Товаров"}</div>
            <div>{products}</div>
          </div>
          <div className='promaction'>
            <input type="text" placeholder='Промокод'/>
            <button ><FaArrowRight /></button>
          </div>
          <div className='line-res'></div>
          <div className='sum-product'>
            <div>Итог</div>
            <div>{price}</div>
          </div>
          <div className='of'>Оформление заказа</div>
        </div>
      </div>
      
    </div>
  )
}
