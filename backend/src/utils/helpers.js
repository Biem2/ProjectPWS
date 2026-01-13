const crypto = require('crypto');

/**
 * Generate random API key
 */
function generateApiKey(prefix = 'nha_', length = 32) {
    const randomString = crypto.randomBytes(length).toString('hex').substring(0, length);
    return `${prefix}${randomString}`;
}

/**
 * Generate API secret
 */
function generateApiSecret(length = 64) {
    return crypto.randomBytes(length).toString('hex');
}

/**
 * Calculate expiry date (default 1 year from now)
 */
function calculateExpiryDate(days = 365) {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date;
}

/**
 * Format response
 */
function successResponse(data, message = 'Success') {
    return {
        success: true,
        message,
        data
    };
}

/**
 * Format error response
 */
function errorResponse(message, errors = null) {
    const response = {
        success: false,
        message
    };
    
    if (errors) {
        response.errors = errors;
    }
    
    return response;
}

/**
 * Pagination helper
 */
function paginate(page = 1, limit = 10) {
    page = parseInt(page) || 1;
    limit = parseInt(limit) || 10;
    
    const offset = (page - 1) * limit;
    
    return {
        limit,
        offset,
        page
    };
}

/**
 * Format pagination response
 */
function paginationResponse(data, total, page, limit) {
    return {
        data,
        pagination: {
            total,
            page: parseInt(page),
            limit: parseInt(limit),
            totalPages: Math.ceil(total / limit)
        }
    };
}

module.exports = {
    generateApiKey,
    generateApiSecret,
    calculateExpiryDate,
    successResponse,
    errorResponse,
    paginate,
    paginationResponse
};