import { Routes, Route, BrowserRouter } from 'react-router-dom'
import Cart from './components/Cart'
import Footer from './components/Footer'
import Header from './components/Header'
import Products from './components/Products'
import Promo from './components/Promo'
import { ProductProvider } from './context/ProductContext'
import { modalStore } from './stores/ModalStore'
import { observer } from 'mobx-react-lite'

const App = observer(() => {

  const { isModalOpen } = modalStore

  return (
    <ProductProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={
            <>
              <Promo />
              <Products />
            </>
          } />
          <Route path="/cart" element={
            <>
              <Cart />
            </>

          } />
        </Routes>

        <Footer />

        {isModalOpen && <Modal />}

      </BrowserRouter>
    </ProductProvider>
  )
})

export default App
