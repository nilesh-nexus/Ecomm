const pool = require("../db");

const updatePassword = async (email, password) => {
    try {
        return await pool.query(
            `UPDATE users 
             SET password_hash = $1
             WHERE email = $2
             RETURNING id, email`,
            [password, email]
        );
    } catch (error) {
        console.log(`ERROR IN UPDATE PASSWORD: ${error}`);
        return {
            success: false,
            status: 500,
        };
    }
};

module.exports = {
    updatePassword
};
