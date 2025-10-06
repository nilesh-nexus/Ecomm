const { getProductById } = require("../models/product")

const getProduct = async(pid) => {
    const result = await getProductById(pid)
    if(!result.rowCount){
        return ({success:false,message:"No Product found"})
    }
    return{
        success: true,
        count: result.rowCount,
        result: result.rows[0]
    }
}

module.exports = {
    getProduct
}