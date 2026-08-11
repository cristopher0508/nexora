import React, {useEffect, useState} from 'react';
import Axios from 'axios';
import '../css_components/PerfumesSection.css'

interface PerfumesData {
    author_id: number,
    company_name: string,
    created_at: string,
    id: number,
    photo: string,
    product_category: string,
    product_description: string,
    product_imagemain: string,
    product_name: string,
    product_photos: string[],
    product_price: string,
    product_stock: number
}




export const PerfumesSection = ():React.ReactNode =>{
    const [data, setData] = useState<PerfumesData[]>([{
        author_id: 0,
        company_name: "",
        created_at: "",
        id: 0,
        photo: "",
        product_category: "",
        product_description: "",
        product_imagemain: "",
        product_name: "",
        product_photos: [""],
        product_price: "",
        product_stock: 0


}])
    useEffect(()=>{
        const fetchProducts = async(): Promise<void>=>{
            const response = await Axios.get("http://localhost:3000/api/product/perfumes-product")
            console.log(response.data)
            setData(response.data)
        }
        fetchProducts()
    }, [])
    return(
        <>
        <div className='perfumes-section-container'>
            <h3 className="title-perfumes">
                Aromas y Perfumes
            </h3>
            <div className='ul-perfumes'>
             {data.map((dat: PerfumesData)=>{
                return(
                    <div className='container-products-perfumes'>
                        <div className='div-img-perfumes'>
                            <img src={`http://localhost:3000/uploads/products/${dat.product_imagemain}`} alt="" className='product-photo-perfumes' />
                        </div>
                        <div className='container-information-perfumes'>
                            <div className='container-photo-perfume'>
                                <img src={`http://localhost:3000/uploads/company_images/${dat.photo}`} alt="" className='photo-author-perfume' />
                            </div>
                            <div className='information-product-presentation'>
                            <h3 className='product_name'>{dat.product_name}</h3>
                            <p className='product_description'>{dat.product_description}</p>
                            <h4 className='product_precio'>${dat.product_price}</h4>
                            <button className='button-interesting-perfume'>Comprar ahora</button>
                            </div>
                        </div>

                    </div>
                )
             })}

            </div>
        </div>
        </>
    )
}