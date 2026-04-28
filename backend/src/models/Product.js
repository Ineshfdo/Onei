class Product {
  static table = "products";

  static fillable = [
    "name",
    "description",
    "price",
    "category",
    "subcategory",
    "image",
    "ram",
    "storage"
  ];
}

export default Product;
