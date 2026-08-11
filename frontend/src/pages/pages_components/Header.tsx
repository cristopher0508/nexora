import React from 'react'
import nexoraLogo from '../assets_components/nexora-logo.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCartShopping, faMagnifyingGlass,faHouse } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'

export  const Header = (): React.ReactNode =>{
    return(
        <>
        <header className='header'>
            <img src={nexoraLogo} alt="" className='header-logo'  />
            <div className='inputsearch'>
            <FontAwesomeIcon icon={faMagnifyingGlass} className='search-icon'/>
            <input type="text" name="" id="" className='header-search'  placeholder='Haz una busqueda....'/>
            </div>
            <Link to="/all"><FontAwesomeIcon icon={faHouse} className='house-icon'/></Link>
            <FontAwesomeIcon icon={faCartShopping} className='header-icon'/>
        </header>
        </>

    )
}