import db from "../config/db.js";

const createOrders = async(buyer_id, total, items)=>{
    try{
        const query = `INSERT INTO orders(buyer_id, total, items) VALUES ($1, $2, $3) RETURNING *;`
        const result = await db.query(query, [buyer_id, total, JSON.stringify(items)])

        const orderId = result.rows[0].id

        for (item of items){
            const secondQuery = `INSERTO INTO order_items(
            order_id, product_id, seller_id, quatity, unit_price, subtotal)
            VALUES($1, $2, $3, $4, $5, $6);`
            const secondResult = await db.query(secondQuery, [orderId, item.product_id
                ,item.author_id, item.quantity, item.unit_price, item.subtotal
            ])
        }
        return `Todos las compras se hicieron exitosamente. `


    }catch(error){
        return "Error: "+error;
    }
}

export default {createOrders}
