class Order {
  static table = "orders";

  static fillable = [
    "user_id",
    "items",
    "total_amount",
    "customer_name",
    "customer_email",
    "customer_phone",
    "shipping_address"
  ];
}

export default Order;
