import React, {useState, useEffect} from 'react'
import { useParams } from 'react-router-dom'
import Axios from 'axios'
import { Header } from './pages_components/Header'
import { Link } from 'react-router-dom'
import { type OrderItems } from './pages_components/ModalCart'
import '../css/showprofile.css'

interface ProfileWithProducts{
    address: string,
    company_name: string,
    description: string,
    id: number,
    photo: string,
    product_description: string,
    product_imagemain: string,
    product_name: string,
    product_price: string,
    product_stock: number
}

interface dataOrders{
    buyer_id: number,
    created_at:string,
    id:number,
    items_snapshot: OrderItems[],
    total: string,
    updated_at:string
}

export const ShowCompanyProfile = (): React.ReactNode =>{
    const [data, setData]  = useState<ProfileWithProducts[]>([])
    const [ordersData, setOrdersData] = useState<dataOrders[]>([])
    const {id} = useParams()
    useEffect(()=>{
        const fetchProfile = async ():Promise<void>=>{

            const response = await Axios.get(`http://localhost:3000/api/auth/cprofile/${id}`)
            console.log(response.data)
            setData(response.data)

        }
        const bringOrders = async ():Promise<void>=>{
            const response = await Axios.get(`http://localhost:3000/api/orders/showOrders/${id}`)
            setOrdersData(response.data)
            console.log(response)

        }

        fetchProfile()
        bringOrders()
    }, [])
    return (<>
     <Header />
     {data.length > 0 && (
        
     <div className='div-profile-contain'>
        
               
        <div className='div-photo-contain'>
            <img src={`http://localhost:3000/uploads/company_images/${data[0].photo}`} alt=""  className='profile_photo'/>
        </div>
        
        <div className='div-contain-information-profile'>
            <div className='container-protector-image'>
            <div className='container-product-presentacion'>
                <img src={`http://localhost:3000/uploads/products/${data[0].product_imagemain}`} alt="" className='product-presentacion'/>
            </div>
            </div>
            <div className='contain-information-description'>
                <h3 className='company_name'>{data[0].company_name}</h3>
                <p className='company_description'>{data[0].description}</p>
            </div>

        </div>
                <div className='contain-products-company'>
                <div className='contain-products-profileCompany'>
                {data.map((product)=>{
                    return(<>
                    <div className='product-contain'>
                        <div className='product-photo-contain'>
                        <Link to={`/product/${product.id}`}><img src={`http://localhost:3000/uploads/products/${product.product_imagemain}`} alt="" className='photo_contain'/></Link>    
                        </div>
                        <div className='contain-product-information'>
                            <h3 className='product_name'>{product.product_name}</h3>
                            <p className='product_description'>{product.product_description}</p>
                            <strong className='product_stock'>Quedan: {product.product_stock} cantidades</strong>
                            <h4 className='product_price'>${product.product_price}</h4>
                            <button className='button_reservar'>Reservar</button>
                            <button className='button_comprar'>Comprar</button>

                        </div>
                    </div>
                    </>)
                })}
                </div>

                <div className='contain-orders'>
                    <h3 className='title-orders'>Tus Compras</h3>
                    <div className='content-products-orders'>
                    {ordersData.map((order)=>{
                        return(
                            order.items_snapshot.map((product)=>{
                                return(
                                    <div className='content-order-product'>
                                        <div className='order-div-img'>
                                            <img src={`http://localhost:3000/uploads/products/${product.product_photo}`} alt=""  className='order-img'/>
                                        </div>
                                    </div>
                                )
                            })
                        )
                                     
                    })}
                    </div>
                </div>
            </div>
        
     </div>
     )}
    
    </>)

}
