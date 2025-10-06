const pool = require('../db');

const createOrder = async (user_id, orderStatus, grandTotal) => {
    return await pool.query(
        `INSERT INTO orders (user_id, status, total) VALUES ($1, $2, $3) RETURNING *`,
        [user_id, orderStatus, grandTotal]
    );
};

const createOrderLineItem = async (order_id, product_id, quantity, unit_price) => {
    return await pool.query(
        `INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES ($1, $2, $3, $4) RETURNING *`,
        [order_id, product_id, quantity, unit_price]
    );
};  

const updateOrderStatus = async(orderId, orderStatus) => {
    try {
        return await pool.query(
            `UPDATE orders SET status = $1 WHERE id = $2`,
            [orderStatus, orderId]
        )
    } catch (error) {
        console.log('ERROR IN UPDATE ORDER STATUS :',error.message)
    }
}

const getConfirmationOrder = async(orderId) => {
    try {
        return await pool.query(
            `SELECT 
                o.id,
                o.user_id,
                o.status,
                o.total,
                o.created_at,
                json_agg(
                    json_build_object(
                        'item_id', i.id,
                        'product_id', i.product_id,
                        'quantity', i.quantity,
                        'unit_price', i.unit_price
                    )
                ) AS items,
                to_jsonb(s.*) AS shipping,
                to_jsonb(p.*) AS payment
            FROM orders o
            LEFT JOIN order_items i ON o.id = i.order_id
            LEFT JOIN order_shipping s ON o.id = s.order_id
            LEFT JOIN order_payment p ON o.id = p.order_id
            WHERE o.id = $1
            GROUP BY o.id, o.user_id, o.created_at, o.status, s.*, p.*`,
            [orderId]
        )
    } catch (error) {
        console.log('ERROR IN GETCONFIRMATION ORDER QUERY ',error);
    }
}

const getOrdersByUId = async(user_id) => {
    try {
        return await pool.query(
            `SELECT 
                o.id,
                o.user_id,
                o.status,
                o.total,
                o.created_at,
                json_agg(
                    json_build_object(
                        'item_id', i.id,
                        'product_id', i.product_id,
                        'quantity', i.quantity,
                        'unit_price', i.unit_price
                    )
                ) AS items,
                to_jsonb(s.*) AS shipping,
                to_jsonb(p.*) AS payment
            FROM orders o
            LEFT JOIN order_items i ON o.id = i.order_id
            LEFT JOIN order_shipping s ON o.id = s.order_id
            LEFT JOIN order_payment p ON o.id = p.order_id
            WHERE o.user_id = $1
            GROUP BY o.id, o.user_id, o.created_at, o.status, s.*, p.*`,
            [user_id]
        )
    } catch (error) {
        console.log('ERROR IN GET ORDER QUERY ',error);
    }
}

module.exports = {
    createOrder,
    createOrderLineItem,
    updateOrderStatus,
    getConfirmationOrder,
    getOrdersByUId
};
