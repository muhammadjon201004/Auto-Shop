import React from 'react'
import "./Category.css"
import { TbCarTurbine } from 'react-icons/tb'
import { GiCarBattery, GiCarDoor, GiCartwheel } from 'react-icons/gi'
import { RiOilFill } from 'react-icons/ri'
import { PiSeatbelt, PiTireBold } from 'react-icons/pi'
import { MdOutlineFlashAuto } from 'react-icons/md'
import { FaCar, FaCarSide, FaWind } from 'react-icons/fa'

export default function Category() {

    const categoryInfo = [
        {
            icon: <FaCarSide className='icon' />,
            nameCategory: "Все товары",
            quantity: 7578
        },
        {
            icon: <TbCarTurbine className='icon' />,
            nameCategory: "Оригинальные запчасти",
            quantity: 730
        },
        {
            icon: <GiCarDoor className='icon' />,
            nameCategory: "Кузовные запчасти",
            quantity: 730
        },
        {
            icon: <RiOilFill className='icon' />,
            nameCategory: "Автомасла",
            quantity: 730
        },
        {
            icon: <GiCarBattery className='icon' />,
            nameCategory: "Аккумуляторы",
            quantity: 730
        },
        {
            icon: <PiTireBold className='icon' />,
            nameCategory: "Неоригинальные запчасти",
            quantity: 278
        },
        {
            icon: <PiSeatbelt className='icon' />,
            nameCategory: "Запчасти для ТО",
            quantity: 730
        },
        {
            icon: <RiOilFill className='icon' />,
            nameCategory: "Автохимия",
            quantity: 730
        },
        {
            icon: <MdOutlineFlashAuto className='icon' />,
            nameCategory: "Автолампы",
            quantity: 730
        },
        {
            icon: <FaCar className='icon' />,
            nameCategory: "Запчасти ВАЗ, ГАЗ, КАМАЗ",
            quantity: 730
        },
        {
            icon: <FaWind className='icon' />,
            nameCategory: "Автостёкла",
            quantity: 730
        },
        {
            icon: <GiCartwheel className='icon' />,
            nameCategory: "Диски",
            quantity: 730
        },
    ]
    return (
        <div className='con-category'>
            {categoryInfo.map((item, index) => (
                <div className="category">
                    {item.icon}
                    <div className='info'>
                        <h1>{item.nameCategory}</h1>
                        <div>{item.quantity} {item.quantity > 1 ? "товаров" : "товар"}</div>
                    </div>
                </div>))}

        </div>
    )
}
