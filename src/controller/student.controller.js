const {getStudent, getStudentByRollNumber, addStudent, putStudent,patchStudent,deleteStudent} = require("../service/student.service");

exports.getStudent = (req,res)=>{
    const studentData = getStudent();

    return res.send({studentData});
}

exports.getStudentByRoll = (req,res)=>{
    const {rollNumber} = req.params;
    let roll = Number(rollNumber);
    const studentData = getStudentByRollNumber(roll);

    return res.send({studentData});
}

exports.addStudent = (req,res)=>{
    const data = req.body;
    console.log(data);
    const studentData = addStudent(data);

    return res.send({"Message": "Successfully added a new student",studentData});

}

exports.putStudent = (req,res)=>{
   const {rollNumber} = req.params;
   const data = req.body;
    let roll = Number(rollNumber);
    const studentData = putStudent(roll, data);
    return res.send({"Message": "Successfully updated student data",studentData});
}

exports.patchStudent = (req,res)=>{
    const {rollNumber} = req.params;
    const data = req.body;
        let roll = Number(rollNumber);
        const studentData = patchStudent(roll, data);
        return res.send({"Message": "Successfully updated student name",studentData});
    }

    exports.deleteStudent = (req,res)=>{
        const {rollNumber} = req.params;
            let roll = Number(rollNumber);
            const studentData = deleteStudent(roll);
            return res.send({"Message": "Successfully deleted student data",studentData});
        }
