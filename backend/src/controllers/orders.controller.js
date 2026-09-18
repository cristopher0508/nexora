import ordersModel from "../model/orders.model.js";

export const createOrders = async(req, res)=>{
    try{
        const {buyer_id, total, items} = req.body
        console.log(buyer_id, total, items)
        const result = await ordersModel.createOrders(buyer_id, total, items)
        res.status(200).json({message:"Todo salio correctamente", datos: result})
        

    }catch(error){
        return res.json({message: `Hubo un error: ${error}`})
    }
}