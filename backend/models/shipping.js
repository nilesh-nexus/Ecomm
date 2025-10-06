const pool = require('../db');

const createShipping = async (
  order_id,
  recipient_name,
  address_line_1,
  address_line_2,
  city,
  state,
  postal_code,
  country,
  phone,
  shipping_method,
  shipping_status,
  tracking_number,
  email
) => {
  return await pool.query(
    `INSERT INTO order_shipping 
     (order_id, recipient_name, address_line1, address_line2, city, state, postal_code, country, phone, shipping_method, shipping_status, tracking_number,email) 
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13) 
     RETURNING *`,
    [
      order_id,
      recipient_name,
      address_line_1,
      address_line_2,
      city,
      state,
      postal_code,
      country,
      phone,
      shipping_method,
      shipping_status,
      tracking_number,
      email
    ]
  );
};

module.exports = {
  createShipping
};
