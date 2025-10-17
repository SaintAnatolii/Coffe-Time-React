import { useState, useEffect } from "react";
import CartItem from "./CartItem";
import { cartController } from "../services/cartService";

const Cart = () => {
    const [cartItems, setCartItems] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [orderStatus, setOrderStatus] = useState(null);

    useEffect(() => {
        const cart = cartController.getCart();
        setCartItems(cart);
    }, []);

    const handleItemRemove = (removedId) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== removedId));
    };


    const handleSubmitOrder = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);
        const orderData = {
            customer: {
                name: formData.get('name'),
                phone: formData.get('phone'),
                address: formData.get('address')
            },
            payment: formData.get('payment'),
            items: cartItems,
            total: cartItems.reduce((total, item) => total + (item.price * item.count), 0),
            orderDate: new Date().toISOString()
        };

        if (!orderData.customer.name || !orderData.customer.phone || !orderData.customer.address) {
            setOrderStatus({ type: 'error', message: 'Пожалуйста, заполните все поля' });
            return;
        }

        if (cartItems.length === 0) {
            setOrderStatus({ type: 'error', message: 'Корзина пуста' });
            return;
        }

        setIsLoading(true);
        setOrderStatus(null);

        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(orderData)
            });

            if (response.ok) {
                const result = await response.json();
                setOrderStatus({
                    type: 'success',
                    message: 'Заказ успешно оформлен! Номер заказа: ' + result.id
                });

                cartController.clearCart();
                setCartItems([]);

                e.target.reset();
            } else {
                throw new Error('Ошибка сервера');
            }
        } catch (error) {
            setOrderStatus({
                type: 'error',
                message: 'Произошла ошибка при оформлении заказа. Попробуйте еще раз.'
            });
        } finally {
            setIsLoading(false);
        }
    };

    const totalAmount = cartItems.reduce((total, item) => total + (item.price * item.count), 0);

    return (
        <>
            <div className="cart">
                <div className="container cart__container">
                    <h2 className="cart__title">Корзина ({cartItems.length})</h2>

                    {cartItems.length === 0 ? (
                        <p className="cart__empty">У вас пока нет ни одного товара в корзине</p>
                    ) : (
                        <>
                            <ul className="cart__items">
                                {cartItems.map(item => (
                                    <CartItem
                                        key={item.id}
                                        data={item}
                                        onRemove={handleItemRemove}
                                    />
                                ))}
                            </ul>

                            <div className="cart__summary">
                                <h3 className="cart__summary-title">Итого: </h3>
                                <p className="cart__total"><strong>{totalAmount} ₽</strong></p>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {cartItems.length > 0 && (
                <section className="order">
                    <div className="container">
                        <h2 className="order__title">Доставка</h2>

                        {/* Статус заказа */}
                        {orderStatus && (
                            <div className={`order__status order__status_${orderStatus.type}`}>
                                {orderStatus.message}
                            </div>
                        )}

                        <form className="order__form" onSubmit={handleSubmitOrder}>
                            <input
                                className="order__input"
                                type="text"
                                name="name"
                                placeholder="Имя"
                                required
                            />
                            <input
                                className="order__input"
                                type="tel"
                                name="phone"
                                placeholder="Телефон"
                                required
                            />
                            <input
                                className="order__input order__input_address"
                                type="text"
                                name="address"
                                placeholder="Адрес"
                                required
                            />

                            <fieldset className="order__payment">
                                <h3 className="order__payment-title">Оплата:</h3>

                                <label className="order__payment-label">
                                    <input
                                        className="order__radio"
                                        type="radio"
                                        name="payment"
                                        value="card"
                                        required
                                    />
                                    Картой
                                </label>

                                <label className="order__payment-label">
                                    <input
                                        className="order__radio"
                                        type="radio"
                                        name="payment"
                                        value="cash"
                                        defaultChecked
                                    />
                                    Наличные
                                </label>
                            </fieldset>

                            <button
                                type="submit"
                                className="cart__order-button"
                                disabled={isLoading}
                            >
                                {isLoading ? 'Оформляем заказ...' : `Оформить заказ на ${totalAmount} ₽`}
                            </button>
                        </form>
                    </div>
                </section>
            )}
        </>
    );
};

export default Cart;