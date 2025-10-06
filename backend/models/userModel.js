const pool = require("../db");

const getUserByEmail = async (email) => {
    try {
        return await pool.query(
            `SELECT id, name, email, password_hash, phone, created_at 
             FROM users WHERE email = $1`,
            [email]
        );
    } catch (error) {
        console.error('DB Error in getUserByEmail:', error);
        throw error;
    }
};

const createProfile = async (name, email, password_hash) => {
    try {
        return await pool.query(
            `INSERT INTO users (name, email, password_hash) 
             VALUES ($1, $2, $3) 
             RETURNING id, name, email, created_at`,
            [name, email, password_hash]
        );
    } catch (error) {
        console.error('DB Error in createUser:', error);
        throw error;
    }
};

const updateProfile = async(fullName, phone, email) => {
    try {
        console.log(`UPDATE PROFILE DATA : ${fullName}-${phone}-${email}`);
        return await pool.query(
            'UPDATE users SET name = $1, phone = $2 WHERE email = $3 RETURNING name, phone, email',
            [fullName, phone, email]
        );
    } catch (error) {
        console.log(`ERROR : ${error}`);
        return ({success:false, message: error.message});
    }
}

const updatePassword = async(hashNewPassword, email) => {
    try {
        return await pool.query(
            'UPDATE users SET password_hash = $1 WHERE email = $2',
            [hashNewPassword, email]
        );
    } catch (error) {
        console.log(`CHANGE PASSWORD ERROR : ${error.message}`);
        return({success: false, message:error.message});
    }
}



module.exports = {
    getUserByEmail,
    createProfile,
    updateProfile,
    updatePassword
};
