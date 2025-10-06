const { createShipping } = require('../models/shipping');


const shippingModel = async (shippingAddress, orderId) => {
  try {
    const {
      firstName,
      lastName,
      address_line_1,
      address_line_2,
      city,
      postal_code,
      state,
      country,
      phoneNo,
      email
    } = shippingAddress;

    const recipient_name = `${firstName} ${lastName}`;

    const shipping_method = 'standard';
    const shipping_status = 'pending';
    const tracking_number = null;

    const result = await createShipping(
      orderId,
      recipient_name,
      address_line_1,
      address_line_2,
      city,
      state,
      postal_code,
      country,
      phoneNo,
      shipping_method,
      shipping_status,
      tracking_number,
      email
    );

    return result.rows[0];

  } catch (error) {
    console.error('Error in shippingModel:', error.message);
    throw error;
  }
};

module.exports = {
  shippingModel
};
