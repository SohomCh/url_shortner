const express=require('express')
const{handleGenerateNewShortURL,handleAnanlytics}=require('../controller/url')

const router = express.Router();
router.post("/",handleGenerateNewShortURL);


module.exports=router;