const Joi = require("joi");

const productSchema = Joi.object({
    name: Joi.string().trim().min(2).max(75).required(),
    description: Joi.string().min(2).max(300).required(),
    price: Joi.number().min(0).required(),
    salePrice: Joi.number().min(0).allow(null, ""),
    gender: Joi.string().allow("", null),
    category: Joi.string(),
    sku: Joi.string().trim().required(),
    size: Joi.string().trim(),
    color: Joi.string().allow("", null),
    stock: Joi.number().integer().min(0).required()
});

module.exports = { productSchema };
