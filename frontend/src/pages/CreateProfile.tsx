import React, {useContext, useEffect} from 'react'
import { CompanyForm } from './pages_components/CompanyForm';
import { IndividualForm } from './pages_components/IndividualForm';
import { UserContext, type User } from '../context/Authcontext';
import { useNavigate } from 'react-router-dom';

export const CreateProfile = ():React.JSX.Element | null =>{
    const navigate = useNavigate()
    const datos: string | null = localStorage.getItem("user")
    const user: User = datos ? JSON.parse(datos): null
    useEffect(()=>{
        console.log(user)
        if(datos == ""){
            navigate("/login-user")
        }
    }, [user])
    
    switch(user?.account_type){
        case "company":
            return(<CompanyForm />)
            break;
        case "individual":
            return(<IndividualForm />)
            break;
        default:
            return(<><div>no hay nada que buscar</div></>)
    }
}
