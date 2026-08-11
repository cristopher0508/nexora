import db from '../config/db.js';
import bcrypt from "bcrypt"

const createUser = async(name, email, password, account_type)=>{
    

    const query = 'INSERT INTO users(name, email, password, account_type) VALUES ($1, $2, $3, $4) RETURNING *';

    const result = await db.query(query, [name, email, password, account_type]);

    return result.rows[0]
}

const findUserByEmail = async(email)=>{
  try{
    const query = 'SELECT * FROM users WHERE email = $1'

    const result = await db.query(query, [email])

    
    return result.rows[0]
  }
  catch(error){
    console.log(`Hubo un Error ${error}`)
    return null;
  }
};

export default {createUser, findUserByEmail}