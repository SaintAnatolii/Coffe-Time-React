//import styles from './Header.module.css'
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import ProductContext from '../context/ProductContext';

const Header = () => {
    const { setCategory } = useContext(ProductContext);

    const handleCategoryChange = (newCategory) => {
        setCategory(newCategory);
    };

    return (
        <>
            <header className="header">
                <div className="container header__container">

                    <Link href="stylesheet" to="/" className="header__logo-link">
                        <img src="src/assets/image/logo.svg" alt="logo" className="header__logo" />
                    </Link>

                    <nav className="header__nav">
                        <ul className="header__menu">
                            <li className="header__menu-item active">
                                <Link to="/" className="header__menu-link" onClick={() => handleCategoryChange('tea')}>Чай</Link> {/* При клике устанавливаем категорию 'tea' */}
                            </li>
                            <li className="header__menu-item">
                                <Link to="/" className="header__menu-link" onClick={() => handleCategoryChange('coffee')}>Кофе</Link> {/* При клике устанавливаем категорию 'coffee' */}
                            </li>
                            <li className="header__menu-item">
                                <Link to="/" className="header__menu-link" onClick={() => handleCategoryChange('teapots')}>Чайники</Link> {/* При клике устанавливаем категорию 'teapots' */}
                            </li>
                            <li className="header__menu-item">
                                <Link to="/" className="header__menu-link" onClick={() => handleCategoryChange('cezves')}>Турки</Link> {/* При клике устанавливаем категорию 'cezves' */}
                            </li>
                            <li className="header__menu-item">
                                <Link to="/" className="header__menu-link" onClick={() => handleCategoryChange('other')}>Прочее</Link> {/* При клике устанавливаем категорию 'other' */}
                            </li>
                        </ul>
                    </nav>

                    <Link to="/cart" className="header__cart-link">
                        <img src="src/assets/image/bag.svg" alt="" />
                    </Link>
                </div>
            </header>
        </>
    )
}

export default Header;
