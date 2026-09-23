import React, {useEffect, useState} from 'react';
import {  useCart } from '../../context/CartContenxt';
import '../css_components/modalcart.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import { type Product } from '../../context/CartContenxt';
import { useCard } from '../../context/CardContext';
import Axios from "axios"

interface CartModalProps {
    onClose: () => void
}

export interface OrderItems{
    product_id: number,
    product_photo:string,
    product_author_id:number,
    product_quantity:number,
    product_unit_price: number
    product_subtotal:number
}

interface OrderProduct {
    buyer_id: number,
    total: number,
    items : OrderItems[]

}

interface ToastMessage {
    type: "success" | "error",
    text: string
}
export const ModalCart = ({onClose}: CartModalProps):React.ReactNode =>{
     const [data, setData] = useState<OrderProduct[]>([])
     const [toast, setToast] = useState<ToastMessage |  null>(null)

     const dataAuthor :string = localStorage.getItem("profile") ?? ""
     const author = dataAuthor ? JSON.parse(dataAuthor) : null
     const {cart} = useCart()
     const {card} = useCard()

     const showToast = (type: "success" | "error", text:string):void=>{
        setToast({type, text})
        setTimeout(()=>{
            setToast(null)
        }, 5000)

     }
  
     const doOrders = async(arrayProduct: Product[]):Promise<void>=>{
        const result :number = arrayProduct.reduce((accumulator, product)=>accumulator + product.price, 0)
        console.log(`El total de la compra es : ${result}`)
        console.log(card)
         if(result > parseFloat(card.card_balance)){
            showToast("error", "no tienes balance suficiente")
            return;

         }

         const items : OrderItems[] = arrayProduct.map((product)=>({
            product_id: product.id,
            product_photo: product.product_photo,
            product_author_id: product.author_id,
            product_quantity: product.quantity,
            product_unit_price: product.price,
            product_subtotal: product.price * product.quantity

         }))

         const order: OrderProduct = {
            buyer_id: author.user_id,
            total: result,
            items: items

         }

         try{
            const response = await Axios.post("http://localhost:3000/api/orders/create-order", order)
            console.log(response)
            showToast("success", "Compra hecha existosamente")

         }catch(error){
            console.log(`Hubo un error: ${error}`)
         }


         



         
     }

     useEffect(()=>{
        console.log(cart)
     }, [])



    return(<>
    <div className='modal-content'>
        <div className='content-cart'>
            <div className='div-title-cart'>
                <h3 className='title-Cart'>Tus Productos</h3>
                <FontAwesomeIcon icon={faXmark} className='close-icon' onClick={onClose}/>
                
            </div>
        <div className='products-content'>
          {cart.map((product)=>{
            return(<>
            <div className='content-product'>
                <div className='div-img-photo-cart'>
                    <img src={`http://localhost:3000/uploads/products/${product.product_photo}`} alt=""  className='photo-cart'/>
                </div>
                <div className='product-cart-information'>
                    <h3 className="product_name">{product.Product_name}</h3>
                    <strong className='product_price'>${product.price}</strong>
                    <p className='product_cantidad'>Cantidad: {product.quantity}</p>
                </div>
            </div>
            </>)
          })}
          <button className='button-comprar' onClick={()=>{doOrders(cart)}}>Comprar</button>
          {toast &&(<div className={`toast toast-${toast?.type}`}>
            {toast?.text}
          </div>)}
          </div>
        </div>
    </div>
    </>)
}