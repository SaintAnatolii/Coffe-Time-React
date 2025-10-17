import { createContext, useState } from "react";

const ProductContext = createContext()

const ProductProvider = ({ children }) => {

    const [products, setProducts] = useState([])

    const [category, setCategory] = useState("tea")

    return (
        <ProductContext.Provider value={{ products, setProducts, category, setCategory }}>
            {children}
        </ProductContext.Provider>
    )
}

export { ProductProvider }
export default ProductContext;
