import React, {useState, useEffect} from 'react';
import Axios from 'axios';
import { useParams } from 'react-router-dom';
import { Header } from './pages_components/Header';
import { useCard } from '../context/CardContext';
import CardLogo from '../assets/nexoroLogoCard.png';
import '../css/card.css'
interface CardForm {
    card_name: string,
    card_identification: string,
    author_id?: string
}

interface dataCard {
    author_id: number,
    card_balance: string,
    card_id: number,
    card_identification:string,
    card_name: string,
    card_number: string,
    created_at:string,
    status: string,
    update_at:string
}

export const Card = ()=>{
    const [noCard, setNoCard] = useState<boolean>(false)
    const [dataCard, setDataCard] = useState<dataCard>()
    const {card, addToCard} = useCard()

       const {user_id} = useParams()
       
    const [data, setData] = useState<CardForm>({
        card_name: "",
        card_identification:"",
        author_id: user_id   
    
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>):void =>{
        setData((prevData)=>({
            ...prevData,
            [e.target.name]:e.target.value
        }))


    }

    const handleSubmit = async(e: React.FormEvent<HTMLFormElement>):Promise<void> =>{
        e.preventDefault()
        console.log(data)
        const form = new FormData()
        form.append("card_name", data.card_name.trim())
        form.append("card_identification", data.card_identification.trim())
        

        const response = await Axios.post(`http://localhost:3000/api/card/create-card`, data)
        console.log(response.data)

    }
    useEffect(()=>{
        const fetchCard = async():Promise<void>=>{
            const response = await Axios.get(`http://localhost:3000/api/card/showCard/${user_id}`)
            setDataCard(response.data)
            addToCard(response.data)
            console.log(card)
            console.log(response)
            if(response.data == "No se encuentra usuario"){
                setNoCard(false)
            }
            else{
                setNoCard(true)
            }


        }
         
        fetchCard()


     
    }, [])
    return(<>
    <Header />
    {noCard ? (<div className='card-container'>
        <div className='card-content'>
            <img src={CardLogo} alt="" className='card-logo-img' />
            <h3 className='card_content_name'>{dataCard?.card_name}</h3>
            <span className='card_number'>Card Number: {dataCard?.card_number}</span>
            <p className='card_balance'>Balance: {dataCard?.card_balance}</p>

        </div>


    </div>):(<div className='card-content-register'>
        <form action="" className='form-content-card' onSubmit={handleSubmit}>
            <h3 className='title-content-register'>
                New Card
            </h3>
            <label htmlFor="" className='label-register-card'>Name:</label>
            <input type="text" name="card_name" id="" className='input-name-card'onChange={handleChange} />
            <label htmlFor="" className='label-register-card'>Identification:</label>
            <input type="text" name="card_identification" id="" className='input-name-card'onChange={handleChange} />
            <button type="submit" className='button-submit-card'>Submit</button>
        </form>
    </div>)}
    
    </>)
}