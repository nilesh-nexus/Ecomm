const crypto = require('crypto');

const cartLineItem = (cart = []) => {
  if (cart.length === 0) {
    return {
      success: false,
      msg: "Empty Basket..!"
    };
  }

  return cart.map(({ id, name, quantity, price }) => ({
    id,
    name,
    qty: quantity,
    price
  }));
};


const getSubTotal = (lineItem) => {
    return lineItem.reduce((total, item) => {
            return total + item.qty * parseFloat(item.price);
    }, 0);
}

const getGrandTotal = (total) => {
    return total + Number(99);  
}

const generateReceiptId = () => {
  return 'rcpt_' + crypto.randomBytes(4).toString("hex");
};

module.exports = {
    cartLineItem,
    getSubTotal,
    getGrandTotal,
    generateReceiptId
}