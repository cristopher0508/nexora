import React, {useState, useEffect} from 'react'
import { useParams } from 'react-router-dom'
import Axios from 'axios'
import { Header } from './pages_components/Header'
import { Link } from 'react-router-dom'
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


export const ShowCompanyProfile = (): React.ReactNode =>{
    const [data, setData]  = useState<ProfileWithProducts[]>([])
    const {id} = useParams()
    useEffect(()=>{
        const fetchProfile = async ():Promise<void>=>{

            const response = await Axios.get(`http://localhost:3000/api/auth/cprofile/${id}`)
            console.log(response.data)
            setData(response.data)

        }

        fetchProfile()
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
        
     </div>
     )}
    
    </>)

}
