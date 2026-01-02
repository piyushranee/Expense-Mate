import express from "express";
import { getUser, login, logout, register } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
const router = express.Router();



router.post("/register", register);
router.post("/login", login);
router.get("/logout",  logout);
router.get("/getUser",protect,getUser);

router.post("/upload-image",upload.single("image"),(req,res) =>{
    if(!req.file){
    return res.status(400).json({message: "No file uploaded "});
    }
    const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${ req.file.filename}`;
    res.status(200).json({imageUrl});
});
export default router;