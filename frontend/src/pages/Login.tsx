import React, { useEffect, useState} from 'react'
import NexoraLogo from '../assets/nexora-logo.png'
import { UserContext, type User } from '../context/Authcontext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import '../css/login.css'

interface TakenUser{
    email:string,
    password: string;
    
}

interface DataUser{
    account_type: string,
    created_at: string,
    email: string,
    id: number,
    name: string,
    password:string
}

export const Login = ()=>{
    useEffect(()=>{
        const datosLimpiados : void = localStorage.setItem("user", "")
        localStorage.setItem("profile", "")
        console.log(datosLimpiados)
    },[])



    const [usuario, setUsuario] = useState<TakenUser>({
        email:"",
        password: "",
    })

    const navigate = useNavigate()
    
    

    

    const handleChange = (e:React.ChangeEvent<HTMLInputElement>)=>{
        setUsuario((prev:TakenUser)=>({
            ...prev,
            [e.target.name]: e.target.value

        }))

    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void=>{
        e.preventDefault()
        const takenuser : TakenUser ={
            email: usuario.email.trim(),
            password: usuario.password.trim()
        }

        if(!takenuser.email || !takenuser.password){
            console.log("Por favor complete todos los pasos")
            
        }
        axios.post("http://localhost:3000/api/auth/login", takenuser)
        .then((res)=>{
            console.log(res)
            const data: DataUser = res.data;
            if(data){
            localStorage.setItem("user", JSON.stringify(res.data))    
            navigate('/create-profile')
            }
            if(res.data.message == "Eres un usuario perfil"){
            localStorage.setItem("profile", JSON.stringify(res.data.userProfile))
            navigate("/create-product")
            }
            
        })
        
        .catch((error)=>{
            console.log(`Hubo un error,  ${error}`)
        })

        
        

    }

   

    return(
        <div className='login-container' >
            <form className='login-form'onSubmit={handleSubmit}>
                <div className="img-container">
                    <img src={NexoraLogo} alt="" className='logo'/>
                </div>
                <h2 className='login-title'>Bienvenido a Nexora</h2>
                <label htmlFor="" className='text-label'>Email:</label>
               <input type="email" name="email" id="" className='input-login' required
               onChange={handleChange}/> 
               <label className='text-label'>Password:</label>
               <input type="password" name="password" id="" className="input-login" required
               onChange={handleChange} />
               <button type="submit" className="button-form">Iniciar Sesion</button>
            </form>
        </div>
    )
}