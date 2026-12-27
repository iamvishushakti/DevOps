const express = require('express');
const {getUser, getSingleUser} = require("../controller/UserController");

const router = express.Router();

// Define your user routes here
router.get('/get-user', async (req, res) => {
    try{
        const page = req.query.page||1;
        const data = await getUser(page);
        return res.status(200).json({data});
    }catch(error){
        return res.status(300).json({message: error.message});
    }
});

router.get('/get-user/{:user_id}', async (req, res, next) => {
    try{
        const userId = req.params.user_id;
        const data = await getSingleUser(userId);
        res.status(200).json({ data });
    }catch(error){
        return res.status(300).json({message: error.message});
    }
});

module.exports = router;