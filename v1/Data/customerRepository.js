// ------------------
// Her er alle funksjonene som kommuniserer direkte med databasen. Ingen andre lag gjør dette, kun repository.
// En forespørsel vil da se slik ut:    Klient > Routes (med middleware) > Controller > Repository > SQL-databasen på port 3306
// ------------------



const mysql = require('mysql2/promise');



// Jeg kunne også brukt en .env-fil, men jeg tenkte at passord ikke er personlig, og derfor er det ikke nødvendig for denne oppgaven.
const dbinfo = {
    host: 'localhost',
    user: 'root',
    password: 'Skole123',
    database: 'store_db'
}


//Henter alle kunder
async function fetchCustomers() {
    try {
        const connection = await mysql.createConnection(dbinfo);

        console.log('Connected to database');

        
        const [results] = await connection.execute('SELECT * FROM customer');

        await connection.end();

        return results;

    } catch (error) {
        console.log(error)
    }
}


//Henter en kunde
async function fetchSingleCustomer(customer_id) {
    try {
        const connection = await mysql.createConnection(dbinfo);

        const [results] = await connection.execute(
            'SELECT * FROM customer WHERE customer_id = ?',
            [customer_id]
        );


        await connection.end();
        console.log('Query results:', results);
        return results;
    } catch (error) {
        console.log(error)
    }

}



// Lager en kunde. Jeg bruker denne funksjonen både i authController, for registrering, og i customerController, med rolle-begrensing, for admin-kontrollering av kunder.
async function createCustomer(first_name, last_name, email, address_id, age, phone, role, password, username) {
    try {
        const connection = await mysql.createConnection(dbinfo);
        console.log("Connected to database");

        const [results] = await connection.execute(
            'INSERT INTO customer(first_name, last_name, email, address_id, age, phone, role, password, username) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [first_name, last_name, email, address_id, age, phone, role, password, username]
        );

        await connection.close();


        return results;
    } catch (error) {
        console.log(error)
    }

}


// Oppdaterer en kunde
async function updateCustomer(first_name, last_name, email, address_id, age, phone, role, password, username, customer_id) {
    try {
        const connection = await mysql.createConnection(dbinfo);
        console.log("Connected to database");

        const [results] = await connection.execute(
            'UPDATE customer SET first_name = ?, last_name = ?, email = ?, address_id = ?, age = ?, phone = ?, role = ?, password = ?, username = ? WHERE customer_id = ?',
            [first_name, last_name, email, address_id, age, phone, role, password, username, customer_id]
        );

        await connection.close();


        return results;
    } catch (error) {
        console.log(error)
    }

}

// Sletter en kunde
async function deleteCustomer(id) {
    try {
        const connection = await mysql.createConnection(dbinfo);
        console.log("Connected to database");

        const [results] = await connection.execute(
            'DELETE FROM customer WHERE customer_id = ?',
            [id]
        );
        await connection.close();
        return results;
    } catch (error) {
        console.log(error)
    }
}



//Denne henter kunde fra brukernavn, brukes til autentiseringen i authController
async function fetchUsername(username) {
    try {
        const connection = await mysql.createConnection(dbinfo);

        const [results] = await connection.execute(
            'SELECT * FROM customer WHERE username = ?', [username])


        console.log(results);
        await connection.end();
        return results[0];

    } catch (error) {
        console.log(error)
    }
}




module.exports = {
    fetchCustomers,
    fetchSingleCustomer,
    createCustomer,
    updateCustomer,
    deleteCustomer,
    fetchUsername
};