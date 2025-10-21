const cart = require('./before'); 
// const cart = require('./after'); 
// const cart = require('./after_class'); 

console.log(cart)

beforeEach(() => {
  cart._reset();
});

describe('Shopping Cart', () => {
  test('adds a new item', () => {
    cart.addItem(1, "Apple", 1.5, 2);
    expect(cart.getTotal()).toBe(3.0);
  });

  test('adds same item increases quantity', () => {
    cart.addItem(1, "Apple", 1.5, 2);
    cart.addItem(1, "Apple", 1.5, 3);
    expect(cart.getTotal()).toBe(7.5);
  });

  test('removes an item', () => {
    cart.addItem(1, "Apple", 1.5, 2);
    cart.addItem(2, "Banana", 1.0, 1);
    cart.removeItem(1);
    expect(cart.getTotal()).toBe(1.0);
  });

  test('applies discount', () => {
    cart.addItem(1, "Apple", 10, 1);
    cart.applyDiscount("SUMMER10");
    expect(cart.getTotal()).toBe(9.0);
  });

  test('invalid discount code doesn’t crash', () => {
    cart.addItem(1, "Apple", 10, 1);
    cart.applyDiscount("WRONGCODE");
    expect(cart.getTotal()).toBe(10.0);
  });
});
