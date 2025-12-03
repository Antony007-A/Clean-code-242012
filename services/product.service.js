const Product = require("../entities/product.entity");
const ProductExistsError = require("../errors/ProductExistsError");
const productRepository = require("../repositories/product.repository");

class ProductService {
  listAll() {
    return productRepository.findAll();
  }

  create(newProduct) {
    const existingProduct = productRepository.findByName(newProduct.name);

    if (existingProduct) {
      throw new ProductExistsError();
    }

    const productEntity = new Product(newProduct);

    return productRepository.create(productEntity);
  }

  delete(id) {
    this.findById(id);

    productRepository.delete(id);

    return;
  }

  findById(id) {
    const existingProduct = productRepository.findById(id);

    if (!existingProduct) {
      throw new Error("Produto não existe");
    }

    return existingProduct;
  }

  // update(id, values) {
  //   const existingProduct;
  // }
  update(id, data) {
    const existingProduct = productRepository.findById(id);

    if (!existingProduct) {
      throw new Error("Produto não existe");
    }

    const updatedProduct = new Product({
      ...existingProduct,
      ...data,
      id,
      createdAt: existingProduct.createdAt,
    });

    return productRepository.update(id, updatedProduct);
  }

}

module.exports = new ProductService();
