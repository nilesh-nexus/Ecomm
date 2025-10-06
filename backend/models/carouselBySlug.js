const pool = require("../db");

const carouselSlug = async (slug) => {
    return await pool.query(`
      SELECT 
        c.id AS carousel_id,
        c.name AS carousel_name,
        c.slug,
        json_agg(
          json_build_object(
            'id', p.id,
            'name', p.name,
            'price', p.price,
            'image_url', p.image_url,
            'description', p.description
          ) ORDER BY cp.position
        ) AS products
      FROM carousels c
      JOIN carousel_products cp ON cp.carousel_id = c.id
      JOIN products p ON p.id = cp.product_id
      WHERE c.slug = $1 AND c.is_active = true
      GROUP BY c.id
    `, [slug]);
}

module.exports = {
    carouselSlug
}
