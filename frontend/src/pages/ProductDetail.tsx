import React, {useState, useEffect} from 'react';
import Axios from 'axios'
import { Header } from './pages_components/Header';
import { useParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCartShopping } from '@fortawesome/free-solid-svg-icons'
import '../css/product-detail.css'

interface ProductDetail{
    address: string,
    author_id: number,
    company_email:string,
    company_name:string,
    created_at:string,
    description:string,
    id: number,
    p: string,
    photo: string,
    product_category:string,
    product_description:string,
    product_imagemain:string,
    product_name: string,
    product_photos: string[],
    product_price:string,
    product_stock:number,
    type_products: string,
    user_id:number

}

export const ShowProfile = ():React.ReactNode =>{
    const [productData, setProductData] = useState<ProductDetail>()
    const {id} = useParams()
    const [defaultPhoto, setDefaultPhoto]= useState("")
    useEffect(()=>{
        const fetchProduct = async():Promise<void>=>{
            const response = await Axios.get(`http://localhost:3000/api/product/product/${id}`)
            console.log(response.data)
            setProductData(response.data)
            setDefaultPhoto(response.data.product_imagemain)

        }
        fetchProduct()
    }, [])

    const changePhoto = (photo:string)=>{
        setDefaultPhoto(photo)
    }
    return(
        <>
        <Header />
        <div className='container-body-product'>
            <div className="container-product-detail">
                <div className='container-product-photos'>
                    <div className='product-photos'>
                     {productData?.product_photos.map((photo)=>{
                        return(
                            <div className='container-min-photo' onClick={()=>{changePhoto(photo)}}>
                                <img src={`http://localhost:3000/uploads/products/${photo}`} alt="" className='min-photo' />
                            </div>
                        )
                     })}
                    </div>
                    <div className='container-product-photo-main'>
                        <img src={`http://localhost:3000/uploads/products/${defaultPhoto}`} alt="" className='photo-main' />
                    </div>
                </div>
                <div className='container-product-information'>
                    <h2 className='product-name-product'>{productData?.product_name}</h2>
                    <p className='product-name-description'>{productData?.product_description}</p>
                    <h3 className='product-name-price'>${productData?.product_price}</h3>
                    <h4 className='product-name-stock'>Cantidad:{productData?.product_stock}</h4>
                    <button className='button-carrito'>Agregar al Carrito <FontAwesomeIcon icon={faCartShopping} className='icon-carrito'/></button>
                     <button className='button-comprar'>Comprar</button>
                </div>
                
            </div>

        </div>
        </>
    )
}