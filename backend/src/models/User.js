class User {
  static table = "users";

  static fields = [
    "name",
    "email",
    "password",
    "role",
    "token"
  ];
}

export default User;
