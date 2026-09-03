import Product from '../model/products.model.js'

export const allProducts = async(req, res)=>{
    try{
        const products = await Product.allProducts();
        return res.json(products)

    }catch(error){
        return res.json({message: `Error : ${error} `})
    }

}

export const showProduct = async(req, res)=>{
    try{
    const {id} = req.params;
    const product = await Product.showProduct(id)
    return res.json(product)
    }catch(error){
        return res.json({message: `Hubo un error:  ${error}`})
    }

}

export const searchProduct = async(req, res)=>{
    try{
        const {product_name} = req.query
        const products = await Product.searchProduct(product_name)
        return res.json(products)
    }catch(error){
        return res.json({message: `Hubo un error: ${error}`})
    }
}