const {getCustomerAddress, getAddressByAddId,updateUserAddressById, addUserAddress, deleteAddressById} =  require("../models/address")

const getAddress = async(user_id) => {
    const result = await getCustomerAddress(user_id);
    if (result.rows.length === 0) {
        return res.status(404).json({ message: 'No addresses found for this user' });
    }

    return {
        success: true,
        length: result.length,
        result: result.rows
    }
}

const getAddressById = async(addId) => {
    const result = await getAddressByAddId(addId);
    if (result.rows.length === 0) {
        return res.status(404).json({ message: 'No addresses found for this user' });
    }
    return {
        success: true,
        result: result.rows[0]
    }
}

const updateAddressById = async(address_line_1, address_line_2, city, state, postal_code, country, id) => {
    const result = await updateUserAddressById(address_line_1, address_line_2, city, state, postal_code, country, id);
    if(!result.rowCount){
        return {
            success: false,
            message: "User datails not found...!"
        }
    }
    return {
        success: true,
        message: "address updatation done...",
        result: result.rows[0]
    }
}

const addAddress = async(address_line_1, address_line_2, city, state, postal_code, country, id) => {
    const result = await addUserAddress(address_line_1, address_line_2, city, state, postal_code, country, id);
    if(!result.rowCount){
        return {
            success: false,
            message: "User datails not found...!"
        }
    }
    return {
        success: true,
        message: "address added done...",
        result: result.rows[0]
    }
}

const deleteById = async(id) => {
    const result = await deleteAddressById(id);
    if(!result.rowCount){
        return {
            success: false,
            message: "User datails not found...!"
        }
    }
    return {
        success: true,
        message: "Address Deleted done...",
        result: result.rows[0]
    }
}

module.exports = {
    getAddress,
    getAddressById,
    updateAddressById,
    addAddress,
    deleteById
}