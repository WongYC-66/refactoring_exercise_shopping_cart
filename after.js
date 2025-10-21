// After

let cart = [];
let discountApplied = false;

function addItem(id, name, price, qty) {
  let existed = cart.find(addedItem => addedItem.id === id)

  if (existed) {
    existed.qty += qty
  } else {
    cart.push({ id, name, price, qty })
  }
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id)
}

function getTotal() {
  let sum = 0
  cart.forEach(({ price, qty }) => sum += price * qty)

  sum *= discountApplied ? 0.9 : 1

  return parseFloat(sum.toFixed(2))
}

function applyDiscount(code) {
  switch (code) {
    case "SUMMER10":
      discountApplied = true
      break;
    case "FREESHIP":
      console.log("This code is for shipping, not implemented");
      break;
    default:
      console.log("Invalid discount code");
  }
}

function printCart() {
  console.log("------ CART ------");
  cart.forEach(({ name, qty, price }) => {
    console.log(`${name} x${qty} = $${price * qty}`)
  })
  console.log("TOTAL: $" + getTotal());
}

function _reset() {
  cart = [];
  discountApplied = false;
}

module.exports = {
  addItem,
  removeItem,
  getTotal,
  applyDiscount,
  printCart,
  _reset,
  _getCart: () => cart,
};
