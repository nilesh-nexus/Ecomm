const pool = require('../db');

const createPaymentInstrument = async (order_id,payment_method, rzpOrder,receipt,grandTotal) => {
    try {
        return await pool.query(
            `INSERT INTO order_payment (order_id, payment_method, pm_order_id, payment_status, amount, payment_receipt)
            VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
            [order_id, payment_method, rzpOrder.id, rzpOrder.status, grandTotal, receipt]
        );
    } catch (error) {
        console.error("Error inserting payment:", error);
    }
};

const updatePaymentIntrument = async(razorpayPaymentId, razorpaySignature, order_id) => {
    try{
        return await pool.query(
            `UPDATE order_payment 
            SET transaction_id = $1, signature = $2, payment_status = $3 
            WHERE order_id = $4
            RETURNING *`,
            [razorpayPaymentId, razorpaySignature, 'paid', order_id ]
        )
    }catch(error){
        console.error("Error inserting payment:", error);
    }
}

module.exports = {
    createPaymentInstrument,
    updatePaymentIntrument
};
