class CartController {
    constructor() {
        this.CART_KEY = 'coffeeCart'
    }

    getCart() {
        const cart = JSON.parse(localStorage.getItem(this.CART_KEY)) || []
        return cart
    }

    addToCart(data) {
        const cart = this.getCart()
        const existingItem = cart.find(item => item.id === data.id)

        if (existingItem) {
            existingItem.count += data.count || 1
        } else {
            cart.push(data)
        }

        this.saveCart(cart)
    }

    updateQuantity(productId, newCount) {
        const cart = this.getCart()
        const item = cart.find(item => item.id === productId)

        if (item) {
            item.count = newCount
            this.saveCart(cart)
        }
    }

    removeFromCart(productId) {
        const cart = this.getCart()
        const filteredCart = cart.filter(item => item.id !== productId)
        this.saveCart(filteredCart)
        return filteredCart
    }

    clearCart() {
        localStorage.setItem(this.CART_KEY, JSON.stringify([]))
    }

    saveCart(data) {
        localStorage.setItem(this.CART_KEY, JSON.stringify(data))
    }
}

export const cartController = new CartController()