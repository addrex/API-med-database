const mysql = require("mysql2/promise");

const dbinfo = {
  host: "localhost",
  user: "root",
  password: "Skole123",
  database: "store_db",
};

async function fetchProducts() {
  try {
    const connection = await mysql.createConnection(dbinfo);

    console.log("Connected to database");

    //Execute query
    const [results] = await connection.execute("SELECT * FROM product");

    //Close connection
    await connection.end();

    return results;
  } catch (error) {
    console.log(error);
  }
}

async function updatePrice(price, product_id) {
  try {
    const connection = await mysql.createConnection(dbinfo);
    console.log("Connected to database");

    const [results] = await connection.execute(
      "UPDATE product SET price = ? WHERE product_id = ?",
      [price, product_id],
    );

    await connection.close();
    console.log("Query results:", results);
    return results;
  } catch (error) {
    console.log(error);
  }
}


// Henter antall produkter
async function countProducts() {
    const connection = await mysql.createConnection(dbinfo);

    const [results] = await connection.execute(
        'SELECT COUNT(*) AS total_products FROM product'
    );

    await connection.end();
    return results;
}

// Henter ordre med kunde
// Denne setter sammen data fra både ordre og kunde, for å vise hvem som står bak ordren.
async function getOrdersWithCustomer() {
    const connection = await mysql.createConnection(dbinfo);

    const [results] = await connection.execute(
        `SELECT 
        o.order_id,
        o.customer_id,
        o.order_date,
        c.first_name
        FROM \`order\` o
        JOIN customer c 
        ON o.customer_id = c.customer_id`
    );

    await connection.end();
    return results;
}


//  Gjennomsnitlig pris av produkter
async function avgProductPrice() {
    const connection = await mysql.createConnection(dbinfo);

    const [results] = await connection.execute(
        'SELECT AVG(price) AS average_price FROM product'
    );

    await connection.end();
    return results;
}


// Henter alle ordre (Jeg gadd ikke lage tre nye filer for order-forespørsler, så jeg la alt under product)
async function findAllOrders() {
  try {
    const connection = await mysql.createConnection(dbinfo);
    console.log("Connected to database");


    const [results] = await connection.execute("SELECT * FROM \`order\`");

    await connection.end();

    return results;
  } catch (error) {

    console.log(error);
  }
}







module.exports = {
  fetchProducts,
  updatePrice,
  countProducts,
  getOrdersWithCustomer,
  avgProductPrice,
  findAllOrders
};


