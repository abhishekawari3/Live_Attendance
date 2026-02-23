const express = require('express');
const jwt = require('josnwebtoken');
const bcrypt = require('bcrypt');
const auth = require('../middleware/auth');
const allowRoles = require('../middleware/role');
AttendanceModel = require('../models/model');
const ClassModel = require('../models/model');

const router = express.Router();

router.post('/create-class',auth, allowRoles('teacher'), async(req,res)=>{
    const { className } = req.body;
    const newClass =await ClassModel.create({
        className,
        teacherId: req.userId,
    })
    res.json({
        newClass,
        message: "class created successfully"
    })
});

router.post('/add-student', auth, allowRoles('teacher'), async(req,res)=>{
    const { classId, studentId } = req.body;
    const update = await ClassModel.findOneAndUpdate(
        {_id: classId, teacherId: req.userId},
        {$addToSet: { studentIds: studentId }},
        {new: true}
    );
});

router.post('/mark-attendance', auth, allowRoles('teacher'), async(req,res)=>{
    const {classId, studentId, status, date } =req.body;
    
    const attendanceRecord =await AttendanceModel.create({
        classId,
        studentId,
        status,
        date,
    });
})

module.exports = router;