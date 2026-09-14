import React, {useState} from 'react'
import nexoraLogo from '../assets_components/nexora-logo.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCartShopping, faMagnifyingGlass,faHouse, faUpload, faUser, faCreditCard } from '@fortawesome/free-solid-svg-icons'
import { useCart } from '../../context/CartContenxt'
import { Link } from 'react-router-dom'
import { ModalCart } from './ModalCart'
import Axios from 'axios'

interface Product {
    id: number,
    product_name: string
}

export  const Header = (): React.ReactNode =>{
    const [busqueda, setBusqueda] = useState<string>('')
    const [resultados, setResultados] = useState<Product[]>([])
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [showResult, setShowResult] = useState<boolean>(false)
    const {cart} = useCart()
    const userStorage: string  = localStorage.getItem("profile") ?? "";
    const user = userStorage ? JSON.parse(userStorage) : null

    const handleSearch = async (e: React.ChangeEvent<HTMLInputElement>):Promise<void>=>{ 
        const valor = e.target.value;
        setBusqueda(valor)
        setShowResult(valor !== "")


        if(valor.trim()===""){
            setResultados([])
            return;
        }
        try{
        const response = await Axios.get(`http://localhost:3000/api/product/search-product`, {
            params: {product_name: valor}
        })
        setResultados(Array.isArray(response.data) ? response.data : []);
        console.log(response.data)
        }catch(error){
             console.error(error);
            setResultados([]);
        }
        


    }
    
    return(
        <>
        <header className='header'>
            <img src={nexoraLogo} alt="" className='header-logo'  />
            <div className='inputsearch'>
            <FontAwesomeIcon icon={faMagnifyingGlass} className='search-icon'/>
            <input type="text" name="" id="" className='header-search'  placeholder='Haz una busqueda....'
            onChange={handleSearch}
            />
            <div className={showResult ?'contain-results-search':"contain-results-search-none"}>
                {resultados.map((resultado)=>{
                    return(<>
                    <Link to={`/product/${resultado.id}`} className='link-result'><p className='result-search'>{resultado.product_name}</p></Link>
                    </>)
                })}
            </div>
             
            </div>
            <div className='contain-icon'>
            <Link to="/all"><FontAwesomeIcon icon={faHouse} className='house-icon'/></Link>
            <Link to={`/Create-product/`}>  
            <FontAwesomeIcon icon={faUpload} className='house-icon'/>
            </Link>
            <Link to={`/cprofile/${user?.user_id}`}>
            <FontAwesomeIcon icon={faUser} className='house-icon'/>
            </Link>
            <Link to={`/showCard/${user?.user_id}`}><FontAwesomeIcon icon={faCreditCard} className='house-icon'/></Link>
            <div className='container-cart'>
            <FontAwesomeIcon icon={faCartShopping} className='header-icon' onClick={()=>{setIsCartOpen(true)}}/>
            <strong className='count-cart'>{cart.length}</strong>
            </div>
            </div>
            
        </header>

        {isCartOpen && (
            <ModalCart onClose={()=>{setIsCartOpen(false)}}/>
        )}
        </>

    )
}