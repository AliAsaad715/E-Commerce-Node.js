const express = require('express');

const app = express();
const dotenv = require('dotenv');
const morgan = require('morgan');

dotenv.config({ path: './config.env' });
const dbConnection = require('./config/database');
const categoryRoutes = require('./routes/categoryRoute');
const subCategoryRoutes = require('./routes/subCategoryRoute');
const brandRoutes = require('./routes/brandRoute');
const productRoutes = require('./routes/productRoute');
const userRoutes = require('./routes/userRoute');
const authRoutes = require('./routes/authRoute');
const ApiError = require('./utils/ApiError');
const globalErrorHandler = require('./middlewares/errorMiddleware');

// Middlewares
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

app.use(express.json());

// Mount routes
app.use('/api/v1/categories', categoryRoutes);
app.use('/api/v1/subcategories', subCategoryRoutes);
app.use('/api/v1/brands', brandRoutes);
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/auth', authRoutes);

// Default route
app.get('/', (req, res) => {
    res.send('Welcome to the E-commerce API');
});

app.use((req, res, next) => {
    // Create an error for undefined routes and pass it to the next middleware(error handler)
    next(new ApiError(`Can't find ${req.originalUrl} on this server!`, 400));
});

// Global error handling middleware for express 
app.use(globalErrorHandler);

// Connect to the database
dbConnection();

const PORT = process.env.PORT || 3000;

// Start the server
const sever = app.listen(PORT, () => {
    console.log('I am listening in port 3000')
});

// Handle rejections outside express
process.on('unhandledRejection', (error) => {
    console.log(`UnhandledRejection Errors: ${error.name} | ${error.message}`);
    sever.close(() => {
        console.log('Shutting down...');
        process.exit(1);
    });
});