const { ObjectId } = require('bson');
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email:{
        type: String,
        unique: true,
    },
    password:{
        type: String,
        required: true,
    },
    role:{
        type: String,
        enum:['teacher', 'student','admin'],
        default: 'student',
    }
})

const User = mongoose.model('User', UserSchema);

const classSchema = new mongoose.Schema({
    className: {
        type: String,
        required: true,
    },
    teacherId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    studentIds: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }]
}, { timestamps: true });

const ClassModel = mongoose.model('Class', classSchema);

const AttendanceSchema = new mongoose.Schema({
    classId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Class',   
        required: true
    },
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    },
    status: {
        type: String,
        enum: ["present", "absent"],
        required: true
    }
}, { timestamps: true });

AttendanceSchema.index(
    { classId: 1, studentId: 1, date: 1 },
    { unique: true }
);

const AttendanceModel = mongoose.model('Attendance', AttendanceSchema);

module.exports = AttendanceModel;
module.exports = ClassModel;
module.exports = User;