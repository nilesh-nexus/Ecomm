const { getRootCategory, getCategoryProductById, getCategoriesBySlug } = require("../models/menu");

const getCategory = async() => {
    const result = await getRootCategory();
    if(!result.rows.length){
        return({success:false,message:"No root category found..!"})
    }
    return{
        success:true,
        count: result.rows.length,
        result:result.rows
    }
}

const getCategoryBySlug = async(slug) => {
    const category = await getCategoriesBySlug(slug); // You'll create this function
    if (!category) {
        return ({success:false,message:"No category found by slug..!"});
    }

    const result = await getCategoryProductById(category.id);
    if(!result.rows.length){
        return({success:false,message:"No category found..!"})
    }
    return{
        success:true,
        count: result.rows.length,
        result:result.rows
    }
}

module.exports = {
    getCategory,
    getCategoryBySlug
}