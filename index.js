const { Product } = require('./models');

async function test() {

  const data = await Product.create({
    sku: 'P001',
    name: 'Laptop',
    price: 5000000,
    stock: 10,
    status: 'active'
  });

  console.log(data);
}

test();