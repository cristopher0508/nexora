import Product from '../model/products.model.js'

export const getProductToPresentation = async(req, res)=>{
    try{
        const {category} = req.params

        const product = await Product.getProductToPresentation(category)
        return res.json(product)

    }catch(error){
        res.json({message:`Hubo un error ${error}`})
    }
}

export const interestingPresentacion = async(req, res)=>{
    try{
        const interestingProducts = await Product.interestingPresentation()
        return res.json(interestingProducts)

    }catch(error){
        return res.json(error)
    }
}

export const perfumesPresentation = async(req, res)=>{
    try{
        const perfumesProducts = await Product.perfumesSection()
        return res.json(perfumesProducts)
    }catch(error){
        return `Hubo un error ${error}`
    }

}