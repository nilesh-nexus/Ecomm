const { carouselSlug } = require('../models/carouselBySlug');

const getCarouselBySlug = async (slug) => {
    const result = await carouselSlug(slug);

    if (result.rowCount === 0) {
        return {
            success: false,
            rowCount: result.rowCount
        };
    }

    return result.rows;
};

module.exports = { 
    getCarouselBySlug: getCarouselBySlug 
};
