require('colors');
const fs = require('fs');
const dotenv = require('dotenv');
const dbConnection = require('../../config/database');
const Product = require('../../models/Product');

// Load environment variables from.env file
dotenv.config({ path: '../../config.env' });

dbConnection();

const products = JSON.parse(fs.readFileSync('products.json'));
const insertData = async () => {
    try {
        await Product.create(products);
        console.log(`Data Inserted`.green.inverse);
        process.exit();
    } catch (error) {
        console.log(error);
    };
}

const destroyData = async () => {
    try {
        await Product.deleteMany();
        console.log(`Products Deleted`.red.inverse);
        process.exit();
    } catch (error) {
        console.log(error);
    };
}

if (process.argv[2] === '-i') {
    insertData();
} else if (process.argv[2] === '-d') {
    destroyData();
}
