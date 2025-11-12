const {getStudent,getStudentByRoll,addStudent,putStudent,patchStudent,deleteStudent} = require('../controller/student.controller');
const {Router} = require('express');


const router = Router();

router.get('/getStudent', getStudent);
router.get('/getStudentByRoll/:rollNumber', getStudentByRoll)
router.post('/addStudent', addStudent);
router.put('/putStudent/:rollNumber', putStudent);
router.patch('/patchStudent/:rollNumber', patchStudent);
router.delete('/deleteStudent/:rollNumber', deleteStudent);

module.exports = router;