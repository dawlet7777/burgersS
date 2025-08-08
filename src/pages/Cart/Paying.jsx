import React from 'react';
import s from "./Paying.module.css";
import { useCartStore } from "../../store/useCartStore2";
import humo from "../../assets/img/humo.png";
import visa from "../../assets/img/vis.png";
import uzcard from "../../assets/img/uzcard,svg.png";
export const Paying = () => {
 
    const {totalCount,totalPrice} = useCartStore();

    return (
        <>

            <div className={s.root}>
                <div className={s.text}>
                    <h1>Оплата</h1>
                </div>
                <div className={s.form}>
                    <input placeholder='Номер карты' type="number" />
                    <input placeholder='Срок действия' type="number" />

                </div>
                <div className={s.form + ' ' + s.form1 + ' ' + s.form2}>
                    < input placeholder='Имя' type="text" />
                    < input placeholder='Фамилия' type="text" />
                    < input placeholder='Адрес' type="text" />
                </div>
                <div className={s.category}>
                    <h2>Способы оплаты</h2>
                </div>
                <div className={s.image}>
                    
                    <img className={s.img} src={humo} alt="Humo" />
                    <img className={s.img} src={visa} alt="Visa" />
                    <img className={s.img} src={uzcard} alt="uzcard" />
                </div>
                <div className={s.result}>
                    <h3>Всего пицц закажено: <span className={s.span}>{totalCount()} шт.</span> </h3>
                    <h3>Сумма всех пицц: <span className={s.span}>{totalPrice()} UZS</span> </h3>
                </div>
                <div className={s.button}>
                    <button>Оплатить</button>
                </div>
            </div>
        </>
    )
}