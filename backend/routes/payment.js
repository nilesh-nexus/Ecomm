const {createPaymentInstrument, updatePaymentIntrument} = require('../models/payment');

const createPaymentModel = async (rzpOrder, order_id,receipt,grandTotal) => {
    try {
        const result = await createPaymentInstrument(order_id, 'razor_pay', rzpOrder,receipt,grandTotal);
        return result.rows[0];
    } catch (error) {
        console.error("Error inserting payment:", error);
        throw error;
    }
};

const updatePaymentModel = async (razorpayPaymentId, razorpaySignature, order_id) => {
    try {
        const result = await updatePaymentIntrument(razorpayPaymentId, razorpaySignature, order_id);
        return result.rows[0];
    } catch (error) {
        console.error("Error inserting payment:", error);
        throw error;
    }
}

module.exports = {
    createPaymentModel,
    updatePaymentModel
};
