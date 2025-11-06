import React from 'react'
import './Header.css'
import { IoLocationOutline } from 'react-icons/io5'
import { MdApps, MdPhoneInTalk } from 'react-icons/md'
import { CiUser } from 'react-icons/ci'
import { SlBasket } from 'react-icons/sl'
import { Link } from 'react-router'


export default function Header() {
  return (
    <div>
      <header>
        <div className="top-part">
          <Link to="/" className="logo">
            <div className="first-section">
              <img src="img/Frame.png" alt="" />
              <div className='name-company'>ONER.RU</div>
            </div>
          </Link>
          <div className="second-section">
            <div className="adress">
              <IoLocationOutline className='icon-hed' />
              <div className='select-town'>Выберете свой город</div>
            </div>
            <div className="tell">
              <MdPhoneInTalk className='icon-hed' />
              <div className='select-tell'>Укажыте свой номер</div>
            </div>
            <div className="sing-in">
              <CiUser className='icon-hed' />
              <div className='user'><span>Вход</span>  /  <span>Регистрация</span></div>
            </div>
          </div>
        </div>
        <div className='line'></div>
        <div className="bottom-part">
          <div className="all-category">
            <MdApps size={28} color="white" className='cate' />
            <div>Все категории</div>
          </div>
          <Link to="/sell" className="sell-your-car">
            <div className="basket">
              <SlBasket />
              <div className='bascet'>Корзина</div>
              <div className='item-products'><span>5</span></div>
            </div>
          </Link>
        </div>
      </header>
    </div>
  )
}
