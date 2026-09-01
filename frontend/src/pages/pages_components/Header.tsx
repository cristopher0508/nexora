import React, {useState} from 'react'
import nexoraLogo from '../assets_components/nexora-logo.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCartShopping, faMagnifyingGlass,faHouse } from '@fortawesome/free-solid-svg-icons'
import { useCart } from '../../context/CartContenxt'
import { Link } from 'react-router-dom'
import { ModalCart } from './ModalCart'

export  const Header = (): React.ReactNode =>{
    const [isCartOpen, setIsCartOpen] = useState(false);
    const {cart} = useCart()
    return(
        <>
        <header className='header'>
            <img src={nexoraLogo} alt="" className='header-logo'  />
            <div className='inputsearch'>
            <FontAwesomeIcon icon={faMagnifyingGlass} className='search-icon'/>
            <input type="text" name="" id="" className='header-search'  placeholder='Haz una busqueda....'/>
            </div>
            <Link to="/all"><FontAwesomeIcon icon={faHouse} className='house-icon'/></Link>
            <div className='container-cart'>
            <FontAwesomeIcon icon={faCartShopping} className='header-icon' onClick={()=>{setIsCartOpen(true)}}/>
            <strong className='count-cart'>{cart.length}</strong>
            </div>
            
        </header>

        {isCartOpen && (
            <ModalCart onClose={()=>{setIsCartOpen(false)}}/>
        )}
        </>

    )
}