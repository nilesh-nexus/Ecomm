const pool = require("../db")

const getProductById = async(pid) => {
    return await pool.query(
        'SELECT * FROM products WHERE id = $1',
        [pid]
    )
}

module.exports = {
    getProductById
}