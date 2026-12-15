import { Router } from "express";
import ProductControllers from "../controllers/ProductControllers.js";


const router = Router();

router.post("/api/auth/register" , ApartamentControllers.getAll)
router.post("api/auth/login")
router.get("/getapartament/:id" , ApartamentControllers.getOne)
router.post("/create" ,  ApartamentControllers.CreateApartament )

export default router;