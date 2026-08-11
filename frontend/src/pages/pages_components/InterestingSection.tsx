import React, {useState, useEffect} from 'react';
import Axios from 'axios'
import '../css_components/interesting-presentation..css'

interface InterestingProduct {
    author_id: number,
    company_name: string,
    company_rank: string,
    created_at: string,
    id: number,
    photo: string,
    product_category:string,
    product_description:string,
    product_name: string,
    product_imagemain:string,
    product_photos: string[],
    product_price: string,
    product_stock: number,
    rn:string
}



export const InterestingSection = (): React.ReactNode=>{
    const [data, setData] = useState<InterestingProduct[]>([{
        author_id: 0,
        company_name:"",
        company_rank:"",
        created_at: "",
        id: 0,
        photo: "",
        product_category: "",
        product_description:"",
        product_name: "",
        product_imagemain: "",
        product_photos: ["","","","",""],
        product_price: "",
        product_stock: 0,
        rn: ""

    }])
    useEffect(()=>{
        const getData = async():Promise<void>=>{
            const response = await Axios.get("http://localhost:3000/api/product/interesting-product")
            console.log(response.data)
            setData(response.data)
        }
        getData()
    }, [])
    return(
        <>
        <div className='interesting-container'>
            <h3 className='title-interesting'>Te podria interesar</h3>
            <div className='ul-interesting'>
              {data.map((dat)=>{
                return(
                    <div className="container-products-interesting">
                        <div className="div-img-interesting">
                        <img src={`http://localhost:3000/uploads/products/${dat.product_imagemain}`} alt=""  className='product-photo-interesting'/>
                    </div>
                    <div className="container-information">
                        <div className="container-photo">
                        <img src={`http://localhost:3000/uploads/company_images/${dat.photo}`} alt="" className='photo-author' />
                        </div>
                        <div className="information-product-presentation">
                            <h3 className='product_name'>{dat.product_name}</h3>
                            <p className='product_description'>{dat.product_description}</p>
                            <h4 className='product_precio'>${dat.product_price}</h4>
                            <button className='button-interesting'>Comprar ahora</button>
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