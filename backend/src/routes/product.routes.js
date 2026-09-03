import Express from 'express';
import { createProduct } from '../controllers/create_product.controller.js';
import {uploadProductsImages} from '../config/multerProducts.js';
import { getProductToPresentation, perfumesPresentation } from '../controllers/getProductToPresentation.controller.js';
import { interestingPresentacion } from '../controllers/getProductToPresentation.controller.js';
import { allProducts, showProduct, searchProduct } from '../controllers/allProducts.controller.js';

const router = Express.Router()
router.get("/all", allProducts)
router.get("/product/:id", showProduct)
router.post("/create-product", uploadProductsImages.array('images', 6), createProduct)
router.get("/getproduct-presentation/:category", getProductToPresentation)
router.get("/interesting-product", interestingPresentacion)
router.get('/perfumes-product', perfumesPresentation)
router.get('/search-product', searchProduct)

export default router;