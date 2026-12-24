const { db } = require("../config/db");
const { cloudinary } = require("../config/config");
const { FieldValue } = require("firebase-admin/firestore"); // to generate a timestamp
const ApiError = require("../utils/ApiError");

// Reference the products collection in Firestore
const productsRef = db.collection("products");

// Cloudinary folder path for both create and edit operations
const cloudinaryFolder = "kova/products"

module.exports = {

    // POST: Create a new product document
    // Route: POST /api/products
    async postProduct(req, res) {
        try {
            // Read the product document req
            const {
                name,
                description,
                price,
                salePrice,
                gender,
                category,
                sku,
                size,
                color,
                stock,
                salesCount,
                isFeatured,
            } = req.body;
            
            console.log("Request body:", req.body);

            // Check for duplicate product
            const duplicateProduct = await productsRef
                .where("name", "==", name.trim())
                .limit(1)
                .get();

            if (!duplicateProduct.empty) {
                return res.status(409).json({
                    message: "This product already exists."
                });
            }

            // Check whether an image was uploaded
            if (!req.file) {
                return res.status(400).json({
                    message: "Please upload a product image."
                });
            }

            // Upload image to Cloudinary
            const result = await new Promise((resolve, reject) => {
                const stream = cloudinary.uploader.upload_stream(
                    { folder: cloudinaryFolder },
                    (error, result) => {
                        if (error) reject(error);
                        else resolve(result);
                    }
                );

                stream.end(req.file.buffer);
            });

            // Prepare product data
            const newProductData = {
                name: name,
                // Save Cloudinary image URL: result.secure_url
                image: result.secure_url,
                description: description,
                gender: gender,
                category: category,
                sku: sku,
                size: size,
                color: color,
                stock: stock,
                price: Number(price),
                salePrice: salePrice ? Number(salePrice) : null,
                // set salesCount default to 0 fro newProducts
                salesCount: 0,
                isFeatured: Boolean(isFeatured),
                createdAt: FieldValue.serverTimestamp(),
            };

            // Save newProductData to Firestore and get the document reference
            const newProductRef = await db.collection('products').add(newProductData);
            console.log("Product data being saved:", newProductData);

            return res.status(201).json({
                message: 'Product created successfully',
                id: newProductRef.id,   // Give the new ref an id
                product: newProductData
            });

        } catch (error) {
            console.error("Create product error:", error);

            return res.status(500).json({
            message: "Failed to create product. Please try again."
            });
        }
    },

    async getAllProducts(req, res, next) {
        try {
            const snapshot = await productsRef
                .orderBy("createdAt", "desc") // Sort by creation date, newest first
                .limit(20) 
                .get();

            const products = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data()
            }));

            return res.status(200).json(products);

        } catch (error) {
            return internalError(error, res);
        }
    },
    
    async sale(req, res, next) {
        try {
            const snapshot = await productsRef 
                .where("salePrice", ">", 0)
                .orderBy("salePrice", "asc")
                .orderBy("createdAt", "desc")
                .limit(20)
                .get();

            const products = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data()
            }));

            return res.status(200).json(products);

        } catch (error) {
            console.error("Get all products error:", error);
            return internalError(error, res);
        }
    },

    async getProductById(req, res) {
        try {
            const productRef = productsRef.doc(req.params.id);
            const productSnapshot = await productRef.get();

            if (!productSnapshot.exists) {
                return res.status(404).json({
                    message: "Product not found."
                });
            }

            return res.status(200).json({
                id: productSnapshot.id,
                ...productSnapshot.data()
            });

        } catch (error) {
            return internalError(error, res);
        }
    },

    async getProductByName(req, res) {
        try {
            const snapshot = await productsRef
                .where("name", "==", req.params.name)
                .limit(1)
                .get();

            if (snapshot.empty) {
                return res.status(404).json({
                    message: "Product not found."
                });
            }

            const productDoc = snapshot.docs[0];

            return res.status(200).json({
                id: productDoc.id,
                ...productDoc.data()
            });

        } catch (error) {
            return internalError(error, res);
        }
    },

    async putProduct(req, res) {
        try {
            const productRef = productsRef.doc(req.params.id);
            const productSnapshot = await productRef.get();
    
            if (!productSnapshot.exists) {
                return res.status(404).json({
                    message: "Product not found."
                });
            }
    
            const existingProduct = productSnapshot.data();
    
            // Only allow these product fields to be updated
            const productFields = [
                "name",
                "description",
                "gender",
                "category",
                "sku",
                "size",
                "color",
                "stock",
                "price",
                "salePrice"
            ];
    
            // Keep only fields supplied by the frontend
            const updates = {};
    
            productFields.forEach((field) => {
                if (req.body[field] !== undefined) {
                    updates[field] = req.body[field];
                }
            });
    
            // Check for duplicate product names
            if (
                updates.name &&
                updates.name !== existingProduct.name
            ) {
                const duplicateProduct = await productsRef
                    .where("name", "==", updates.name)
                    .limit(1)
                    .get();
    
                if (!duplicateProduct.empty) {
                    return res.status(409).json({
                        message: "This product already exists."
                    });
                }
            }
    
            // Upload new image if one was selected
            if (req.file) {
                const result = await new Promise((resolve, reject) => {
                    const stream = cloudinary.uploader.upload_stream(
                        // cloundinary folder location 
                        { folder: cloudinaryFolder },
                        (error, result) => {
                            if (error) reject(error);
                            else resolve(result);
                        }
                    );
    
                    stream.end(req.file.buffer);
                });
    
                // Replace existing image URL
                updates.image = result.secure_url;
            }
    
            // Check if there are any changes
            if (Object.keys(updates).length === 0) {
                return res.status(400).json({
                    message: "No changes supplied."
                });
            }
    
            // Save changes to Firestore
            await productRef.update(updates);
    
            // Return updated product
            const updatedSnapshot = await productRef.get();
    
            return res.status(200).json({
                message: "Product updated successfully",
                id: updatedSnapshot.id,
                ...updatedSnapshot.data()
            });
    
        } catch (error) {
            return internalError(error, res);
        }
    },
    
    async deleteProduct(req, res, next) {
        try {
            const productRef = productsRef.doc(req.params.id);
            const productSnapshot = await productRef.get();

            if (!productSnapshot.exists) {
                throw new ApiError(404, "Product not found.");
            }
            await productRef.delete();
            return res.status(200).json({
                message: `Product ${req.params.id} deleted.`
            });

        } catch (error) {
            return internalError(error, res);
        }
    }
};

function internalError(error, res) {
    console.error(error);
    return res.status(500).json({
        message: "Internal server error. Please try again later."
    });
}
