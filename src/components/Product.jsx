//import styles from './Product.module.css'

const Product = ({ data, open }) => {

    const { title, img, price } = data
    return (
        <>
            <li className="products__item">
                <article className="product">
                    <img className="products__image" src={img} alt={title} onClick={() => open(data)} />
                    <div className="product__content">
                        <h3 className="product__title">{title}</h3>
                        <p className="product__price">{price} ₽</p>
                    </div>
                </article>

            </li>
        </>
    )
}

export default Product;