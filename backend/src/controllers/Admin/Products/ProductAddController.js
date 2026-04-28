import Product from "../../../models/Product.js";
import { query } from "../../../config/db.js";

// Create a function called addProduct and pass request and response and it is a async function because i have used await and export the function.
export async function addProduct(req, res) {
  try {
    // Extract the product data from the request body into seperate variables.
    const {name, description, price, category, subcategory, ram, storage} = req.body;

    // Create a variable called imageUrl and set to null.
    let imageUrl = null;
    // If there is any image set the imageUrl to /uploads/products/ with the acual filename 
    if (req.file) {
      imageUrl = `/uploads/products/${req.file.filename}`;
    }
 
    // Merge the body data and the image data
    const data = {
      ...req.body,
      image: imageUrl
    };

    // Only get the product filed that have acutal values 
    const fields = Object.keys(data)
      .filter((key) => Product.fillable.includes(key) && data[key] !== undefined);
    
    // Create a placeholder for the sql insert query
    const placeholders = fields.map(() => "?").join(", ");

    // Join the filedname with coommas for the sql query
    const fieldNames = fields.join(", ");
    
    // Set values of the product fileds from the product object 
    const values = fields.map((key) => data[key]);

    // If the product fileds are empty show 400 error AKA bad requert and show a message saying No valid fields provided for new product
    if (fields.length === 0) {
      return res.status(400).json({
        message: "No valid fields provided for new product",
      });
    }

    // Create a sql varibale to insert the product with the fieldname and the values
    const sql = `INSERT INTO ${Product.table} (${fieldNames}) VALUES (${placeholders})`;

    // Excute the sql query and get the result
    const result = await query(sql, values);

    // After the product added get 201 created successs meesage that saying Product added successfully
    res.status(201).json({
      message: "Product added successfully",
    });
    // If there are any errors catch the error and show in the console Error adding product with the acutal error meesage
  } catch (error) {
    console.error("Error adding product: ", error);
    // Show 500 error meesage AKA internal server error
    res.status(500).json({
      // Show a meessage saing Server Error: Could not add product and show the acutal error meesage 
      message: "Server Error: Could not add product",
      error: error.message,
    });
  }
};
