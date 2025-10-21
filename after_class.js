// After
class Cart {

  constructor() {
    this.cart = []
    this.discountApplied = false;
  }

  addItem(id, name, price, qty) {
    let existed = this.cart.find(addedItem => addedItem.id === id)

    if (existed) {
      existed.qty += qty
    } else {
      this.cart.push({ id, name, price, qty })
    }
  }

  removeItem(id) {
    this.cart = this.cart.filter(item => item.id !== id)
  }

  getTotal() {
    let sum = 0
    this.cart.forEach(({ price, qty }) => sum += price * qty)

    sum *= this.discountApplied ? 0.9 : 1

    return parseFloat(sum.toFixed(2))
  }

  applyDiscount(code) {
    switch (code) {
      case "SUMMER10":
        this.discountApplied = true
        break;
      case "FREESHIP":
        console.log("This code is for shipping, not implemented");
        break;
      default:
        console.log("Invalid discount code");
    }
  }

  printCart() {
    console.log("------ CART ------");
    this.cart.forEach(({ name, qty, price }) => {
      console.log(`${name} x${qty} = $${price * qty}`)
    })
    console.log("TOTAL: $" + this.getTotal());
  }

  _reset() {
    this.cart = [];
    this.discountApplied = false;
  }

}

module.exports = new Cart();