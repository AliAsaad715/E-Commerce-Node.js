const ApiError = require("../utils/ApiError");

const sendErrorForDevelopment = (error, res) => res.status(error.statusCode).json({
    status: error.status,
    error: error,
    message: error.message,
    stack: error.stack,
});

const sendErrorForProduction = (error, res) => res.status(error.statusCode).json({
    status: error.status,
    message: error.message,
});
const handleJwtInvalidSignature = () =>
    new ApiError('Invalid token, please login again..', 401);

const handleJwtExpired = () =>
    new ApiError('Expired token, please login again..', 401);

const globalErrorHandler = (error, req, res, next) => {
    error.status = error.status || 'error';
    error.statusCode = error.statusCode || 500;
    if (process.env.NODE_ENV === 'development') {
        sendErrorForDevelopment(error, res);
    } else {
        if(error.name === 'JsonWebTokenError') {
            error = handleJwtInvalidSignature(); 
        }
        if(error.name === 'TokenExpiredError') {
            error = handleJwtExpired(); 
        }
        sendErrorForProduction(error, res);
    }
};

module.exports = globalErrorHandler;