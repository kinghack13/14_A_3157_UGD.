class Coffee {
  constructor(name, size) {
    this.type = "Coffee";
    this.name = name;
    this.size = size;
    this.price = size === "small" ? 15000 : 22000;
  }

  describe() {
    return `${this.type} ${this.name} (${this.size}) - Rp${this.price}`;
  }
}

class Tea {
  constructor(name, size) {
    this.type = "Tea";
    this.name = name;
    this.size = size;
    this.price = size === "small" ? 12000 : 18000;
  }

  describe() {
    return `${this.type} ${this.name} (${this.size}) - Rp${this.price}`;
  }
}

class DrinkFactory {
  createDrink(type, name, size) {
    if (size !== "small" && size !== "large") {
      throw new Error("Invalid size!");
    }

    const normalizedType = String(type).toLowerCase();
    if (normalizedType === "coffee") {
      return new Coffee(name, size);
    }
    if (normalizedType === "tea") {
      return new Tea(name, size);
    }

    throw new Error("Unknown drink type!");
  }
}

class OrderManager {
  constructor() {
    if (OrderManager.instance) {
      return OrderManager.instance;
    }
    this.orders = [];
    OrderManager.instance = this;
  }

  addOrder(drink) {
    this.orders.push(drink);
  }

  printReceipt() {
    for (const order of this.orders) {
      console.log(order.describe());
    }

    const totalOrders = this.orders.length;
    const subtotal = this.orders.reduce((sum, order) => sum + order.price, 0);
    const hasDiscount = totalOrders >= 2;
    const discount = hasDiscount ? Math.floor(subtotal * 0.1) : 0;
    const totalPayment = subtotal - discount;

    console.log(`Total pesanan: ${totalOrders}`);
    console.log(`Subtotal: Rp${subtotal}`);
    console.log(`Diskon (${hasDiscount ? 10 : 0}%): Rp${discount}`);
    console.log(`Total bayar: Rp${totalPayment}`);
  }
}

const factory = new DrinkFactory();
const m1 = new OrderManager();
const m2 = new OrderManager();

console.log(`Singleton valid: ${m1 === m2}`);

m1.addOrder(factory.createDrink("coffee", "Latte", "large"));
m2.addOrder(factory.createDrink("TEA", "Lemon", "small"));

try {
  factory.createDrink("juice", "Mango", "small");
} catch (err) {
  console.log(`Error: ${err.message}`);
}

try {
  factory.createDrink("tea", "Lemon", "medium");
} catch (err) {
  console.log(`Error: ${err.message}`);
}

m1.printReceipt();