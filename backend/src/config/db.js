import mysql from "mysql2";

const db = mysql.createConnection({
  host: "127.0.0.1",
  user: "root",
  password: "",
  database: "onei",
});

// Create a function called connectDB and export the function.
export function connectDB() {
  // Create a new promise to handle the async database connection operations.
  return new Promise((resolve, reject) => {
    // Try to conntect to the database and catch any errors.
    db.connect((err) => {
    //  If there is any errors reject the promise and show a message in the console saying Database connection failed with actual error message
    if(err){
      reject(err);
      console.log("Database connection failed: ", err);
    }
    // If the database connection conntected successfully resolve the promise and show a message in the console saying MySQL conntected 
     else{
      console.log("MySQL Connected");
      resolve();
    }
  });
})
}

// Create a query function that returns a promise using that we can use async and await using that we can run sql quaries. 
export const query = (sql, params) => {
  return new Promise((resolve, reject) => {
    db.query(sql, params, (err, results) => {
      if (err) reject(err);
      else resolve(results);
    });
  });
};

export default db;