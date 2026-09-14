import React from 'react';
import {  useCart } from '../../context/CartContenxt';
import '../css_components/modalcart.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark } from '@fortawesome/free-solid-svg-icons';

interface CartModalProps {
    onClose: () => void
}
export const ModalCart = ({onClose}: CartModalProps):React.ReactNode =>{
     const {cart} = useCart()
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
          <button className='button-comprar'>Comprar</button>
          </div>
        </div>
    </div>
    </>)
}