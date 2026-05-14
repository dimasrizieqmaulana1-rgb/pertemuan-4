module.exports = (sequelize, DataTypes) => {

  const Product = sequelize.define('Product', {

    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },

    sku: {
      type: DataTypes.STRING(50),
      unique: true,
      allowNull: false
    },

    name: {
      type: DataTypes.STRING(200)
    },

    price: {
      type: DataTypes.DECIMAL(15,2),
      allowNull: false
    },

    stock: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },

    status: {
      type: DataTypes.ENUM('active','inactive','archived'),
      defaultValue: 'active'
    }

  }, {

    timestamps: true,

    indexes: [
      { fields: ['sku'] },
      { fields: ['status'] }
    ]

  });

  Product.associate = function(models) {

    Product.hasMany(models.Item, {
      foreignKey: 'productId'
    });

  };

  return Product;
};