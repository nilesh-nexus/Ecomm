const { createOrder, 
    createOrderLineItem, 
    updateOrderStatus, 
    getConfirmationOrder,
    getOrdersByUId } = require('../models/order');

const orderModel = async (lineItems, grandTotal, user_id) => {
    try {
        const orderResult = await createOrder(user_id, 'pending', grandTotal);
        if (orderResult.rowCount === 0) {
            throw new Error('Failed to create order');
        }

        const order = orderResult.rows[0];
        const lineItemResults = await Promise.all(
            lineItems.map(item =>
                createOrderLineItem(
                    order.id,
                    item.id,
                    item.qty,
                    item.price
                )
            )
        );

        return {
            success: true,
            order,
            lineItems: lineItemResults.map(r => r.rows[0])
        };

    } catch (error) {
        console.error('Error in orderModel:', error.message);
        return { success: false, error: error.message };
    }
};

const updateOrder = async(orderId, orderStatus) => {
    try{
        const result = await updateOrderStatus(orderId, orderStatus)
    }catch(error){
        console.log('Error in orderModel: ',error.message);
        return { success: false, error: error.message };
    }
}

const getConfirmOrder = async(orderId) => {
    try {
        const result = await getConfirmationOrder(orderId);
        if (result.rowCount === 0) {
            return {
                success: false,
                message: 'No Order found',
            };
        }
        console.log(orderId);
        
        return {
            success: true,
            order: result.rows[0],
        }
    } catch (error) {
        console.log('Error in orderModel: ',error.message);
        return { success: false, error: error.message };
    }
}

const getOrders = async(user_id) => {
    try {
        const result = await getOrdersByUId(user_id)
        if(result.rowCount === 0){
            return {
                success: true, 
                count: result.rowCount,
                message: 'No Order found',
            }
        }

        return {
            success: true,
            order:result.rows
        }
    } catch (error) {
        console.log('ERROR IN GET ORDERS :',error);
        return {
            success: false, 
            error: error.message 
        }
    }
}
module.exports = {
    orderModel,
    updateOrder,
    getConfirmOrder,
    getOrders
};
