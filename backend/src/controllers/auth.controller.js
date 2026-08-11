import UserModel from '../model/auth.model.js';
import db from '../config/db.js'
import bcrypt from 'bcrypt'

export  const register = async(req, res)=>{
    console.log(req.body)
    const {name, email, password, account_type} = req.body
    try{
        const existsEmail = await db.query('SELECT * FROM users WHERE email = $1', [email])
        if(existsEmail.rows.length > 0){
            return res.json({message: "User already exist"})
        }
        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = await UserModel.createUser(name, email, hashedPassword, account_type)
        return res.status(200).json({message:"Usuario creado existosamente", newUser})

    }catch(error){console.log(error)
        res.json({message:"error"+error})
    }
}

export const login = async(req, res)=>{
    const {email, password} = req.body
    try{
    const user = await UserModel.findUserByEmail(email)
    if(!user){
        return res.json({message:"User not already"})
    }
    const isMatch = await bcrypt.compare(password, user.password)

    if(!isMatch){
        return res.json({message:"User not already"})
    }
    const profile = await db.query('SELECT * FROM company_profiles WHERE id = $1', [user.id])
    if(profile.rows.length > 0){
        return res.json({message:"Eres un usuario perfil", userProfile:profile.rows[0]})
    }
    return res.json(user);
    }
    catch(error){
        console.log(`Hubo un error :  ${error}`)
    }
    

}


