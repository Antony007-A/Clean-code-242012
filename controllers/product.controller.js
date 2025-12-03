const ProductService = require("../services/product.service");

class ProductController {
  list(request, response) {
    const products = ProductService.listAll();
    response.json(products);
  }

  delete(request, response) {
    const productId = request.params.id;
    ProductService.delete(productId);

    response.status(200).json({ message: "Produto removido com sucesso" });
  }

  create(request, response) {
    const newProduct = ProductService.create(request.body);

    response.status(201).json(newProduct);
  }

  update(request, response) {
    const productId = request.params.id;

    try {
      const updatedProduct = ProductService.update(productId, request.body);
      response.status(200).json(updatedProduct);
    } catch (error) {
      response.status(400).json({ error: error.message });
    }
  }
}

module.exports = new ProductController();
