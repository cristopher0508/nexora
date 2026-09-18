import React, {useState, useEffect} from 'react';
import Axios from 'axios';
import { useCart, type Product } from '../context/CartContenxt';
import { Header } from './pages_components/Header';
import '../css/all.css'
import { Link } from 'react-router-dom';

interface Products {
    author_id: number,
    company_name: string,
    created_at:string,
    id: number,
    photo: string,
    product_category: string,
    product_description:string,
    product_imagemain:string,
    product_name:string,
    product_photos: string[],
    product_price: string,
    product_stock: number

}



export const All = ():React.ReactNode =>{
    const [products, setProducts] = useState<Products[]>([])
    const [allProducts, setAllProducts]= useState<Products[]>([])
    const {cart, addToCart} = useCart()
    const [priceRange, setPriceRange] = useState({
        min: 0,
        max:0
    })
    useEffect(()=>{
        const fetchData = async():Promise<void> =>{
            const response = await Axios.get("http://localhost:3000/api/product/all")
            console.log(response.data)
            setAllProducts(response.data)
            setProducts(response.data)
        }
        fetchData()

    }, [])

    const filterProducts = (category:string):void =>{
        setProducts(allProducts.filter((product)=>product.product_category == category))

    }

    const handlePriceRange = (e: React.ChangeEvent<HTMLInputElement>): void=>{
        const {name, value} = e.target;
        setPriceRange((prev)=>({
            ...prev,
            [name]: parseFloat(value)
        }))
        console.log(priceRange)

    }

    const filterByPrice =():void=>{
        setProducts(allProducts.filter((product)=>
            Number(product.product_price) >= priceRange.min && Number(product.product_price) <= priceRange.max))
    }

    const agregarAlCarrito =(product:Products):void=>{
        const ProductAdded: Product ={
            id: product.id,
            Product_name: product.product_name,
            product_photo: product.product_imagemain,
            price: Number(product.product_price),
            quantity: 1,
            author_id: product.author_id
        }
        addToCart(ProductAdded)
        console.log(cart.length)

    }
    return(
        <>
        <Header />
        <div className='container-all'>
            <div className='container-filters'>
                <h3 className="title-filters">
                    Products filters
                </h3>
                <label className='text-filter-price'>Filter by Price:</label>
                <br />
                <br />
                <label className='text-filter-price'>Min:</label>
                <input type="number" name="min" id="" className='filter-price' defaultValue={priceRange.min}
                onChange={handlePriceRange} />
                <label className='text-filter-price'>Max:</label>
                <input type="number" name="max" id="" className='filter-price' defaultValue={priceRange.max}
                onChange={handlePriceRange} />
                <button type="button" className='button-filter-price' onClick={filterByPrice}>Filtrar</button>
            </div>
            <div className='container-products-all'>
                <ul className='products-all-category'>
                    <h3 className='h3-category'>Category: </h3>
                    <li className="li-product" onClick={()=>{filterProducts('Ropa')}}>Ropa</li>
                    <li className="li-product" onClick={()=>{filterProducts('Tecnologia')}}>Tecnologia</li>
                    <li className="li-product" onClick={()=>{filterProducts('Perfumes')}}>Perfumes</li>
                    <li className="li-product" onClick={()=>{filterProducts('Gaming')}}>Gaming</li>
                    <li className="li-product" onClick={()=>{filterProducts('Fitness')}}>Gym</li>
                </ul>
                <div className='container-products'>
                {products.map((product:Products)=>{
                    return(
                        <div className='container-product'>
                            <div className='container-image-product'>
                                <img src={`http://localhost:3000/uploads/products/${product.product_imagemain}`} alt=""
                                className='image-product'  />
                            </div>
                            <div className='information-products'>
                              <div className='div-img-author'>
                          <Link to={`/cprofile/${product.author_id}`} className='link-profile'> 
                          <img src={`http://localhost:3000/uploads/company_images/${product.photo}`} alt="" className='image-author'  />
                           </Link> 
                                </div>
                                
                                <div className='product-information'>
                                    <h3 className='product-name'>{product.product_name}</h3>
                                    <p className='product-description'>{product.product_description}</p>
                                     <h4 className='product_price'>${product.product_price}</h4>
                                     <strong className='product_stock'>Cantidad: {product.product_stock}</strong>
                                     <Link to={`/product/${product.id}`}><button className='button-ver'>Ver Producto</button></Link>
                                     <button className='button-agregar' onClick={()=>{agregarAlCarrito(product)}}>Agregar al Carrito</button>
                                </div>
                            </div>
                        </div>
                    )
                })}
                </div>
            </div>
        </div>
        </>
    )
}
