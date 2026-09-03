import db from '../config/db.js';

const allProducts = async()=>{
    try{
    const query = 'SELECT p.*, c.company_name, c.photo FROM products p JOIN company_profiles c ON p.author_id = c.user_id ORDER BY p.created_at DESC';
    const result = await db.query(query);
    return result.rows
    }catch(error){
        return `Error: ${error}`
    }
}

const showProduct = async(id)=>{
    try{
        const query = 'SELECT p,*, c.company_name, c.photo FROM products p JOIN company_profiles c ON p.author_id = c.user_id WHERE p.id = $1'
        const result = await db.query(query, [id])
        return result.rows[0]

    }catch(error){
        return `Hubo un error:  ${error}`
    }

}




 const createProduct = async(
    product_name, product_description, product_stock, product_price,
    product_imagemain, product_photos, product_category, author_id
)=>{
    try{
        const query = 'INSERT INTO products(product_name, product_description, product_stock, product_price, product_imagemain, product_photos, product_category, author_id)'
        const queryComplete = query + 'VALUES($1, $2, $3, $4 ,$5 ,$6 ,$7 ,$8)'
        const result = await db.query(queryComplete, [
            product_name, product_description, product_stock, product_price, 
            product_imagemain,product_photos, product_category, author_id
        ])
        return result.rows[0]

    }catch(error){
        console.log("Hubo un error:  " + error)
    }
}

const getProductToPresentation = async(category)=>{
    try{
        const query = 'SELECT p.*, c.company_name FROM products p JOIN company_profiles c ON p.author_id = c.user_id WHERE p.product_category = $1 LIMIT 1;'
        const result = await db.query(query, [category])
        return result.rows[0]

    }catch(error){
        console.log(error)
    }

}

const interestingPresentation = async()=>{
    try{
        const query = `SELECT *
FROM (
    SELECT
        p.*,
        c.company_name,
        c.photo,
        ROW_NUMBER() OVER (PARTITION BY p.author_id ORDER BY p.created_at DESC) AS rn,
        DENSE_RANK() OVER (ORDER BY p.author_id) AS company_rank
    FROM products p
    JOIN company_profiles c ON p.author_id = c.user_id
) sub
WHERE sub.rn <= 2 AND sub.company_rank <= 3`
    const result = await db.query(query)
    return result.rows
    }catch(error){
        console.log(error)
    }
}

const perfumesSection = async()=>{
    try{
        const query = `SELECT p.*, c.company_name, c.photo FROM products p JOIN company_profiles c ON p.author_id = c.user_id WHERE p.product_category ='Perfumes' LIMIT 3;`
        const result = await db.query(query)
        return result.rows
    }catch(error){
        return `Hubo un error ${error}`
    }
}

const searchProduct = async (product)=>{
    try{
        const terminoQuery = `%${product}%`;
        const query = 'SELECT id, product_name FROM products WHERE product_name ILIKE $1'
        const result = await db.query(query, [terminoQuery])
        if(result.rows.length === 0){
            return `No hay resultados para su busqueda`
        }

        return result.rows;

        

    }catch(error){

    }
}


export default {createProduct, getProductToPresentation, interestingPresentation, perfumesSection, allProducts, showProduct, searchProduct}
