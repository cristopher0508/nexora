import React, { useEffect, useState } from 'react';
import NexoraLogo from  '../assets_components/nexora-logo.png'
import '../css_components/company_form.css'
import type { User } from '../../context/Authcontext';
import axios from 'axios'

interface FormData_{
        Company_name: string,
        Company_email: string,
        Country_origin: string,
        Description: string,
        Address: string,
        Type_products: string,
        user_id?: number,
        Photo?: File | null,

    }
export const CompanyForm = ():React.ReactNode=>{
    useEffect(()=>{
        const datos: string | null = localStorage.getItem("user")
        const user :User = datos ? JSON.parse(datos): null
        console.log(user)
    }, [])
    const datos: string | null = localStorage.getItem("user")
    const user :User = datos ? JSON.parse(datos): null
    const [data, setData] = useState<FormData_>({
        Company_name:"",
        Company_email: "",
        Country_origin: "",
        Description: "",
        Address: "",
        Type_products: "",
        user_id: user.id,
        Photo:  null,
    })

    const handleChange = (e:React.ChangeEvent<HTMLInputElement> |React.ChangeEvent<HTMLTextAreaElement>):void=>{
       setData((prevData)=>({
        ...prevData,
        [e.target.name]: e.target.value
       }))
    
        
    }

    const handleFileChange =(e: React.ChangeEvent<HTMLInputElement>):void=>{
        const files = e.target.files?.[0]??null
        setData((prevData)=>({
            ...prevData,
            Photo: files
        }))
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>):void=>{
        e.preventDefault()
        console.log(data)
        const form = new FormData()
        form.append("company_name", data.Company_name.trim())
        form.append("company_email", data.Company_email.trim())
        form.append("country_origin", data.Country_origin.trim())
        form.append("description", data.Description.trim())
        form.append("address", data.Address.trim())
        form.append("type_products", data.Type_products.trim())
        form.append("account_type", user.account_type)
        form.append("user_id", String(data.user_id))
        if(data.Photo){
        form.append("photo", data.Photo)
        }

        axios.post("http://localhost:3000/api/auth/create-profile", form, {headers:{'Content-Type': 'multipart/form-data'}})
        .then((res)=>{
            console.log(res)
        })
        .catch((error)=>{
            console.log(error)
        })
        
    }

    return(
        <div className='container-form'>
         <form className='company-form' onSubmit={handleSubmit}>
          <div className='div-container-img'>
           { <img src={NexoraLogo} alt="" className='img-logo'  /> }
            </div>
            <h2 className='title-company-logo'>Register your company Profile</h2>
            <label htmlFor="">Company_name:</label>
             <input type="text" name="Company_name" id="" className='input_form' onChange={handleChange} />
            <label htmlFor="">Company_email:</label>
            <input type="email" name="Company_email" id="" className='input_form' onChange={handleChange}/>
            <label htmlFor="">Country_origin:</label>
            <input type="text" name="Country_origin" id=""  className='input_form' onChange={handleChange}/>
            <label htmlFor="">Description:</label>
            <textarea name="Description" id="" className='textarea_form' onChange={handleChange}></textarea>
            <label htmlFor="">Address:</label>
            <textarea name="Address" id="" className="textarea_form" onChange={handleChange}></textarea>
            <label htmlFor="">Type_products:</label>
            <input type="text" name="Type_products" id="" className='input_form'onChange={handleChange} />
            <label htmlFor="">Photo:</label>
            <input type="file" accept='image/*' name="Photo" id="" onChange={handleFileChange} />
            <button type="submit" className='button_form'>Sign Up</button>
            </form>
        </div>
    )
}