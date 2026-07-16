// const express = require("express")

// const router = express.Router()

// const productRouter = require("../controllers/product.controller")

// router.get("/",productRouter.productList)       
// export default router

import express from "express";
import { productList } from "../controllers/product.controller.js";

const productRouter = express.Router()

productRouter.get("/product",productList)

export default productRouter