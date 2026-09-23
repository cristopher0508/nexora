import db from "../config/db.js";

const createOrders = async(buyer_id, total, items)=>{
    try{
        const query = `INSERT INTO orders(buyer_id, total, items_snapshot) VALUES ($1, $2, $3) RETURNING *;`
        const result = await db.query(query, [buyer_id, total, JSON.stringify(items)])

        const orderId = result.rows[0].id

        for (const item of items){
            const secondQuery = `INSERT INTO order_items(
            order_id, product_id, seller_id, quantity, unit_price, subtotal)
            VALUES($1, $2, $3, $4, $5, $6);`
            const secondResult = await db.query(secondQuery, [orderId, item.product_id
                ,item.product_author_id, item.product_quantity, item.product_unit_price, item.product_subtotal
            ])

            const queryUpdateQuantity = `UPDATE products SET product_stock = product_stock - $1
            WHERE id = $2`;
            const updateQuantity = await db.query(queryUpdateQuantity, [item.product_quantity, item.product_id])
        }

        const authorCard = `SELECT card_id, author_id, card_balance FROM nexora_cards WHERE author_id = $1`
        const queryCardAuthor = await db.query(authorCard, [buyer_id])
        const updateCard = `UPDATE nexora_cards SET card_balance = card_balance - $1 WHERE card_id = $2`
        const queryUpdate = await db.query(updateCard, [total, queryCardAuthor.rows[0].card_id])

        return `Todos las compras se hicieron exitosamente. `


    }catch(error){
        return "Error: "+error;
    }
}

const bringOrders = async(buyer_id)=>{
    try{
        const query = `SELECT * FROM orders WHERE buyer_id = $1`;
        const result = await db.query(query, [buyer_id])
        return result.rows

    }catch(error){
        return `Hubo un error: ${error}`
    }

}

export default {createOrders, bringOrders}
