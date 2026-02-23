const express = require('express');
const AttendanceModel = require('../models/model');
const auth = require('../middleware/auth');
const allowRoles = require('../middleware/role');

const router = express.Router();

router.get('my-attendance', auth, allowRoles('student'), async(req,res)=>{
    const ateendanceRecords = await AttendanceModel.find(
        {studentId: req.userId}
    ).populate('classId', 'className');

    res.json({
        attendanceRecords,
    });
});

module.exports = router;

