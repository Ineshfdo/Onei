class AcceptedOrder {
  static table = "accepted_orders";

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

export default AcceptedOrder;
