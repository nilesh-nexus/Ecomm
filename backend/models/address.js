const pool = require("../db")

const getCustomerAddress = async(user_id) => {
    try {
        return await pool.query(
            'SELECT * FROM addresses WHERE user_id = $1',
            [user_id]
        )
    } catch (error) {
        console.log(`FETCH ADDRESS BY USER ID : ${error.message}`);
        return({success: false, message:error.message});
    }
}


const getAddressByAddId = async(addId) => {
    console.log('ADDRESS ID IN MODEL :',addId);
    try {
        return await pool.query(
            'SELECT * FROM addresses WHERE id = $1',
            [addId]
        )
    } catch (error) {
        console.log(`FETCH ADDRESS BY ADDRESS ID : ${error.message}`);
        return({success: false, message:error.message});
    }
}

const addUserAddress = async (user_id, address_line_1, address_line_2, city, state, postal_code, country) => {
    try {
        const result = await pool.query(
            `INSERT INTO addresses 
                (user_id, address_line_1, address_line_2, city, state, postal_code, country, is_default, created_at) 
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW()) 
             RETURNING *`,
            [user_id, address_line_1, address_line_2, city, state, postal_code, country, false]
        );

        return { success: true, result: result.rows[0] };
    } catch (error) {
        console.log(`ADD ADDRESS ERROR: ${error.message}`);
        return { success: false, message: error.message };
    }
};


const updateUserAddressById = async(address_line_1, address_line_2, city, state, postal_code, country, id) => {
    try {
        return await pool.query(
            `UPDATE addresses
             SET address_line_1 = $1, address_line_2 = $2, city = $3, state = $4, postal_code = $5, country = $6
             WHERE id = $7
             RETURNING *`,
            [address_line_1, address_line_2, city, state, postal_code, country, id]
        );
    } catch (error) {
        console.log(`ERROR : ${error}`);
        return ({success:false, message: error.message});
    }
}

const deleteAddressById = async(id) => {
    try {
        return await pool.query(
            `DELETE FROM addresses WHERE id = $1 RETURNING *`,
            [id]
        );
    } catch (error) {
        console.log(`ERROR : ${error}`);
        return ({success:false, message: error.message});
    }
}

module.exports = {
    getCustomerAddress,
    getAddressByAddId,
    addUserAddress,
    updateUserAddressById,
    deleteAddressById
}