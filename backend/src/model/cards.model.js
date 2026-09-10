import db from '../config/db.js';


const createCard = async(nombre, card_number,cedula, author_id)=>{

    try{
        const query = `INSERT INTO nexora_cards(card_name,card_number, card_identification, author_id) VALUES ($1, $2, $3, $4)`
        const result = await db.query(query, [nombre, card_number,cedula, author_id])
        return result.rows[0]


    }catch(error){
        return `Hubo un error:  ${error}`
    }
}

const showCard = async(card_id) =>{
    try{
        const query = `SELECT * FROM nexora_cards WHERE author_id = $1`
        const result = await db.query(query, [card_id])
        if(result.rows.length === 0){
            return `No se encuentra usuario`
        }
        return result.rows[0]

    }catch(error){
        return `Hubo un error: ${error}`
    }
}

export default {createCard, showCard}