import ProductsModel from "../model/products.model.js";

export const createProduct = async (req, res)=>{
    console.log(req.files)
    console.log(req.body)
    try{
        if(!req.files || req.files.length === 0){
            return res.status(400).json({message:"Debes subir al menos una imagen"})
        }
        const {product_name, product_description, product_stock,product_price, product_category, author_id}= req.body
        const photo_images = req.files.slice(1).map((f)=>f.filename)
        const newProduct = await ProductsModel.createProduct(
            product_name, product_description, parseInt(product_stock), parseFloat(product_price),
            req.files[0].filename,photo_images, product_category, parseInt(author_id)
        )
        return res.json({message:"Producto creado exitosament", product: newProduct})

    }catch(error){
        console.log("Hubo un error:  " + error)
        return res.json({message:`Hubo un error ${error}`})
    }
    
}