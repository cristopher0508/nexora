import Card from '../model/cards.model.js'
import crypto from 'crypto'
export const createCard = async(req, res)=>{
    console.log(req.body)
    try{
        function generateNumberCard(){
            const digits = crypto.randomInt(100000000000, 999999999999).toString()
            return `NX${digits}`;
        }
        const numberCard = generateNumberCard()
        const {card_name, card_identification, author_id} = req.body;

        const newCard = await Card.createCard(card_name, numberCard,card_identification, parseInt(author_id))
        return res.json(newCard);

    }catch(error){
        return res.json({message:`Hubo un error : ${error}`})
    }
}

export const showCard = async(req, res)=>{
    try{
        const {user_id} = req.params
        const card = await Card.showCard(parseInt(user_id))
        return res.json(card)

    }catch(error){
        res.json({message:`Hubo un error : ${error}`})
    }
}