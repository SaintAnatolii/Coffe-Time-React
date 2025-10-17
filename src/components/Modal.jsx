import { observer } from "mobx-react-lite";
import { modalStore } from "../stores/ModalStore";
import { useEffect, useState, useCallback } from "react";
import { cartController } from "../services/cartService";

const Modal = observer(() => {
    const { closeModal, currentProduct } = modalStore;


    if (!currentProduct) {
        return null;
    }

    const { id, title, img, price, additional = {} } = currentProduct;
    const [count, setCount] = useState(1);

    const totalPrice = count * price;

    const dec = useCallback(() => setCount(prevCount => Math.max(1, prevCount - 1)), []);
    const inc = useCallback(() => setCount(prevCount => prevCount + 1), []);

    const handleInputChange = useCallback((e) => {
        const value = Math.max(1, parseInt(e.target.value) || 1);
        setCount(value);
    }, []);


    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') closeModal();
        };

        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [closeModal]);


    const add = () => {
        cartController.addToCart({ id, title, img, count, price })
        closeModal()
    }

    return (
        <div className="modal-overlay" role="dialog" aria-modal="true">
            <div className="modal">
                <button
                    className="close-button"
                    aria-label="Закрыть"
                    onClick={closeModal}
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>

                <div className="modal-content">
                    <div className="product-image">
                        <img src={img} alt={title} loading="lazy" />
                    </div>

                    <div className="product-details">
                        <h2 className="product-title">{title}</h2>
                        <p className="product-price">{totalPrice} ₽</p>

                        {Object.keys(additional).length > 0 && (
                            <div className="product-info">
                                {Object.entries(additional).map(([key, value]) => (
                                    <div key={key} className="info-row">
                                        <span className="info-label">{key}</span>
                                        <span className="info-value">{value}</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="actions">
                            <div className="quantity-selector">
                                <button
                                    className="quantity-button"
                                    aria-label="Уменьшить количество"
                                    onClick={dec}
                                    disabled={count <= 1}
                                >
                                    −
                                </button>
                                <input
                                    type="number"
                                    className="quantity-input"
                                    value={count}
                                    min="1"
                                    onChange={handleInputChange}
                                    aria-label="Количество товара"
                                />
                                <button
                                    className="quantity-button"
                                    aria-label="Увеличить количество"
                                    onClick={inc}
                                >
                                    +
                                </button>
                            </div>

                            <button className="add-button" id={id} onClick={add}>
                                Добавить в корзину
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
});

export default Modal;