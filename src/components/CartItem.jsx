
import { useCallback, useState, useEffect } from "react";
import { cartController } from "../services/cartService";

const CartItem = ({ data, onRemove }) => {
    const { id, title, img, count: quantity, price } = data;
    const [count, setCount] = useState(quantity);

    useEffect(() => {
        setCount(quantity);
    }, [quantity]);

    const totalPrice = count * price;

    const dec = useCallback(() => {
        const newCount = count - 1;

        if (newCount === 0) {
            cartController.removeFromCart(id);
            if (onRemove) {
                onRemove(id);
            }
        } else {
            setCount(newCount);
            cartController.updateQuantity(id, newCount);
        }
    }, [count, id, onRemove]);

    const inc = useCallback(() => {
        const newCount = count + 1;
        setCount(newCount);
        cartController.updateQuantity(id, newCount);
    }, [count, id]);

    return (
        <>
            <li className="cart-item">
                <img className="cart-item__image" src={img} alt={title} />
                <div className="cart-item__info">
                    <h3 className="cart-item__title">{title}</h3>
                    <div className="cart-item__quantity">
                        <button
                            className="cart-item__quantity-button cart-item__quantity-button_minus"
                            onClick={dec}
                        >
                            -
                        </button>
                        <input className="cart-item__quantity-input" type="number" value={count} readOnly />
                        <button
                            className="cart-item__quantity-button cart-item__quantity-button_plus"
                            onClick={inc}
                        >
                            +
                        </button>
                    </div>
                    <p className="cart-item__price">{totalPrice}&nbsp;₽</p>
                </div>
            </li>
        </>
    )
}

export default CartItem;