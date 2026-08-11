import React, { useEffect, useState } from 'react';
import Axios from 'axios'
import '../css_components/Presentation.css'


interface Product {
author_id : number,
company_name: string,
created_at: string,
id: number,
product_category: string,
product_description: string,
product_imagemain: string,
product_name: string,
product_photos: string[],
product_price: string,
product_stock: number
}

export const Presentation = ({category}:{category:string}):React.ReactNode =>{
    const [data, setData] = useState<Product>({author_id : 0,
company_name: "",
created_at: "",
id: 0,
product_category: "",
product_description: "",
product_imagemain: "",
product_name: "",
product_photos: ["", "", "", "", ""],
product_price: "",
product_stock: 0
})
    useEffect(()=>{
        const fetchDataProduct = async():Promise<void>=>{
            const response = await Axios.get(`http://localhost:3000/api/product/getproduct-presentation/${category}`)
            setData(response.data)
        }
        fetchDataProduct()
     
    }, [category])
    return(
        <>
        <section className='section-presentation'>
          <div className='div-photo'>  
         <img src={`http://localhost:3000/uploads/products/${data.product_imagemain}`} alt=""  className='photo-producto' />
         </div>
         <div className='container-info'>
         <h2 className='author-presentation'>{data.product_name}</h2>
         <p className='p-description'>{data.product_description}</p>
         <h3 className='p-precio'>${data.product_price}</h3>
         <button className='button-vermas'>Ver Mas </button>
         </div>
        </section>
        </>
    )
}