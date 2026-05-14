const { Product } = require('./models');

async function getProducts(page = 1, pageSize = 5) {

  const { rows, count } = await Product.findAndCountAll({

    limit: pageSize,

    offset: (page - 1) * pageSize,

    order: [['createdAt', 'DESC']]

  });

  return {
    products: rows,
    total: count,
    page,
    pages: Math.ceil(count / pageSize)
  };
}

async function test() {

  const result = await getProducts(1, 5);

  console.log(JSON.stringify(result, null, 2));
}

test();