
import { useContext } from 'react';
import ProductContext from '../context/ProductContext';
import productsdb from './../productslist'
import Product from './Product';
import { modalStore } from '../stores/ModalStore';
import { observer } from 'mobx-react-lite';

const Products = observer(() => {
    const { category } = useContext(ProductContext);
    const { openModal } = modalStore


    const getProducts = () => {
        switch (category) {
            case 'tea':
                return productsdb.tea;
            case 'coffee':
                return productsdb.coffee;
            case 'teapots':
                return productsdb.teapots;
            case 'cezves':
                return productsdb.cezves;
            case 'other':
                return productsdb.other;
            default:
                return productsdb.tea;
        }
    };

    const getTitle = () => {
        switch (category) {
            case 'tea':
                return 'Чай';
            case 'coffee':
                return 'Кофе';
            case 'teapots':
                return 'Чайники';
            case 'cezves':
                return 'Турки';
            case 'other':
                return 'Прочее';
            default:
                return 'Чай';
        }
    };

    const products = getProducts();
    const title = getTitle();

    return (
        <>
            <section className="products">
                <div className="container">
                    <h2 className="products__title">{title}</h2>

                    <ul className="products__list">
                        {products.map(item => <Product key={item.id} data={item} open={openModal} />)}
                    </ul>

                </div>
            </section>
        </>
    )
})

export default Products;
