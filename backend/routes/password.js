const {updatePassword} = require('../models/changePassword');
const argon2 = require('argon2');
const changePassword = async(email,password) => {
    const hashPassword = await argon2.hash(password, {
        type: argon2.argon2id,
        memoryCost: 2 ** 16,
        timeCost: 5,
        parallelism: 1,
    });
    const result = await updatePassword(email,hashPassword);
    if (result.rowCount === 0) {
      return { 
        success: false, 
        status: 404, 
        msg: "Account not found" };
    }

    return { 
        success: true, 
        status: 200, 
        user: result.rows[0] 
    };
}

module.exports = {
    changePassword:changePassword
}