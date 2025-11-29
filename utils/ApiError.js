// @desc    This class is responsible about operational errors (like invalid user inputs, etc)
class ApiError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
        this.isOperational = true;// To distinguish between operational errors and programming errors
    }
}

module.exports = ApiError;