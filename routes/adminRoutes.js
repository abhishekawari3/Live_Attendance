const express = require('express');
const User = require('../models/model');
const auth = require('../middleware/auth');
const allowRoles = require('../middleware/role');

const router = express.Router();

router.patch('/promote/:id',auth, allowRoles('admin'), async(req,res)=>{
    await User.findByIdAndUpdate(req.params.id, 
        { role: 'teacher' }
    );
    res.json({
        message: "user promoted to teacher successfully"
    });
});

module.exports = router;