const pool = require("../db")

const getRootCategory = async() => {
    return await pool.query(
        'SELECT * FROM categories'
    )
}

const getCategoryProductById = async(cgid) => {
    return await pool.query(
        'SELECT id, name, price, image_url FROM products WHERE category_id= $1',
        [cgid]
    )
}

async function getCategoriesBySlug(slug) {
    const result = await pool.query(
        'SELECT * FROM categories WHERE slug = $1',
        [slug]
    );
    return result.rows[0];
}

module.exports = {
    getRootCategory,
    getCategoryProductById,
    getCategoriesBySlug
}