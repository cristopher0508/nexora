import React, {useEffect, useRef, useState} from 'react';
import Axios from 'axios';
import Apple from '../assets/apple-logo-png.png'
import Fitness from '../assets/fitness-logo.png'
import Gaming from '../assets/Gaming-logo.png'
import Nike from '../assets/Nike-logo.png'
import Perfume from '../assets/perfume-logo.png'
import photoLogo from '../assets/photo-logo.png'
import { useNavigate } from 'react-router-dom';
import '../css/createProduct.css'

interface ProductData {
    product_name: string,
    product_description: string,
    product_stock: string,
    product_price: string,
    product_category :string,
    images: (File | null)[],
    author_id: number 
}



export const CreateProduct = (): React.ReactNode=>{
    const navigate = useNavigate()
    useEffect(()=>{
        const datos: string | null = localStorage.getItem("profile")
        const user = datos ? JSON.parse(datos): null
        console.log(user)
    }, [])
    const datos: string | null = localStorage.getItem("profile")
    const user = datos ? JSON.parse(datos): null
    const [image1, setImage1] = useState<string>(photoLogo)
    const [image2, setImage2] = useState<string>(photoLogo)
    const [image3, setImage3] = useState<string>(photoLogo)
    const [image4, setImage4] = useState<string>(photoLogo)
    const [image5, setImage5] = useState<string>(photoLogo)
    const [image6, setImage6] = useState<string>(photoLogo)
    const [productData, setProductData] = useState<ProductData>({
        product_name: "",
        product_description: "",
        product_stock: "",
        product_price: "",
        product_category: "",
        images: [null, null, null, null, null, null],
        author_id: user.user_id
    })
    const fileInputRef1 = useRef<HTMLInputElement | null>(null)
    const fileInputRef2 = useRef<HTMLInputElement | null>(null)
    const fileInputRef3 = useRef<HTMLInputElement | null>(null)
    const fileInputRef4 = useRef<HTMLInputElement | null>(null)
    const fileInputRef5 = useRef<HTMLInputElement | null>(null)
    const fileInputRef6 = useRef<HTMLInputElement | null>(null)
    const handleimage = (e:React.MouseEvent<HTMLImageElement>, ref: React.RefObject<HTMLInputElement | null>):void=>{
        console.log(e)
        console.log(ref)
        ref.current?.click()
    }
    const handleInputFile = (e: React.ChangeEvent<HTMLInputElement>,
        setImage: React.Dispatch<React.SetStateAction<string>>,
        index: number
    ):void=>{
        const file = e.target.files?.[0]
        if(file){
            setImage(URL.createObjectURL(file))
        }
        else if(!file){
            return
        }
        setProductData((prev)=>{
            const updatedImages = [...prev.images]
            updatedImages[index] = file
            return {...prev, images: updatedImages}
        })
    }

        const handleTextChange = (e:React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>):void=>{
        setProductData((prev)=>({
            ...prev,
            [e.target.name]:e.target.value
        }
            

        ))
    }


       const handleSubmit = async (e:React.FormEvent<HTMLFormElement>):Promise<void>=>{
            e.preventDefault()
            //console.log("DATOS ACTUALES:", JSON.stringify(productData, null, 2))
            if(!productData.product_name || 
               !productData.product_description || !productData.product_stock || !productData.product_price
              ||!productData.product_category){
                console.log("Hay algunos campos vacios")
                return;

            }

            const validImages = productData.images.filter((f): f is File => f !== null)
            if(validImages.length === 0){
                console.log("Debes de subir al menos una imagen")
                return;
            }

            const formData = new FormData()
            formData.append("product_name", productData.product_name.trim())
            formData.append("product_description", productData.product_description.trim())
            formData.append("product_stock", productData.product_stock.trim())
            formData.append("product_price", productData.product_price.trim())
            formData.append("product_category", productData.product_category.trim())
            validImages.forEach(file=>formData.append("images", file))
            formData.append("author_id", user.user_id)
            try{
                const response = await Axios.post("http://localhost:3000/api/product/create-product", formData, {
                    headers: {'Content-Type': 'multipart/form-data'}
                })
                console.log(response.data)
                navigate("/all")

            }catch(error){
                console.log(error)
            }

       }
        return (
        <>
        <div className='container-createProduct'>
            <form action="" className='form-product' onSubmit={handleSubmit}>
                <h2 className='title-product'>Create Your Product</h2>
                <div className='container-photos-logo'>
                    <img src={Apple} alt=""  className='photo-logo'/>
                    <img src={Fitness} alt="" className='photo-logo' />
                    <img src={Gaming} alt="" className='photo-logo' />
                    <img src={Nike} alt="" className='photo-logo'/>
                    <img src={Perfume} alt="" className='photo-logo'/>
                </div>
                <div className='inputs-label'>
                <label>Product Name:</label>
                <input type="text" name="product_name" id="" className='input-form' onChange={handleTextChange}/>
                <label>Product Description:</label>
                <textarea name="product_description" id="" className='textarea-form' onChange={handleTextChange}></textarea>
                <label>Product Stock:</label>
                <input type="number" name="product_stock" id=""  className='input-form' onChange={handleTextChange}/>
                <label>Product Price:</label>
                <input type="number" name="product_price" id="" className='input-form' onChange={handleTextChange}/>
                <div className='div-container-photos'>
                <label>Product Image Main:</label>
                <div className='div-container-mainPhoto'>
                    <img src={image1} alt=""  className='image-main' 
                    onClick={(e)=>{handleimage(e, fileInputRef1)}}
                    />
                    <input type="file" name="main-photo" id="main-photo" ref={fileInputRef1} accept='image/*'
                    onChange={(e)=>{handleInputFile(e, setImage1, 0)}}/>
                </div>
                <label>Product Images or Colors:</label>
                <div className='div-container-photos-products'>
                    <img src={image2} alt=""  className='images-product'
                    onClick={(e)=>{handleimage(e, fileInputRef2)}}/>
                    <input type="file" name="main-photo" id="product-photo" ref={fileInputRef2}
                    onChange={(e)=>{handleInputFile(e, setImage2, 1)}} />
                    <img src={image3} alt=""  className='images-product'
                    onClick={(e)=>{handleimage(e, fileInputRef3)}}/>
                    <input type="file" name="main-photo" id="product-photo" ref={fileInputRef3}
                    onChange={(e)=>{handleInputFile(e, setImage3, 2)}}/>
                    <img src={image4} alt=""  className='images-product'
                    onClick={(e)=>{handleimage(e, fileInputRef4)}}/>
                    <input type="file" name="main-photo" id="product-photo" ref={fileInputRef4}
                    onChange={(e)=>{handleInputFile(e, setImage4, 3)}}/>
                    <img src={image5} alt=""  className='images-product'
                    onClick={(e)=>{handleimage(e, fileInputRef5)}}/>
                    <input type="file" name="main-photo" id="product-photo" ref={fileInputRef5}
                    onChange={(e)=>{handleInputFile(e, setImage5, 4)}}/>
                    <img src={image6} alt=""  className='images-product'
                    onClick={(e)=>{handleimage(e, fileInputRef6)}}/>
                    <input type="file" name="main-photo" id="product-photo" ref={fileInputRef6}
                    onChange={(e)=>{handleInputFile(e, setImage6, 5)}}/>
                </div>
                <label>Product Category:</label>
                </div>
                <select name="product_category" id="" className='select-form' onChange={handleTextChange}
                value={productData.product_category}>
                    <option value="">Selecciona alguna categoria</option>
                    <option value="Ropa">Ropa</option>
                    <option value="Tecnologia">Tecnologia</option>
                    <option value="Fitness">Fitness</option>
                    <option value="Perfumes">Perfumes</option>
                    <option value="Gaming">Gaming</option>
                </select>
                </div>
                <button type="submit" className='button_form_product'>Crear Producto</button>
            </form>
        </div>
        </>
    )

}
