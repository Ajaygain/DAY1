const studentDetails = [
    {
        "Name" : "Ajay",
        "Roll_No" : 1,
        "Class" : "X",
        "School" : "XYZ High School",
        "Subject" : {

            "Hindi" : 90,
            "English": 80,
            "Telugu" : 75,
            "Maths" : 80,

        }
    },

    {
        "Name" : "Vicky",
        "Roll_No" : 2,
        "Class" : "X",
        "School" : "XYZ High School",
        "Subject" : {
            
            "Hindi" : 95,
            "English": 85,
            "Telugu" : 80,
            "Maths" : 80,
        }

        
    },
] ;


exports.getStudent = () =>{
    return studentDetails;
}

exports.getStudentByRollNumber = (roll)=>{
    for(let i = 0; i<studentDetails.length; i++){

        if(studentDetails[i].Roll_No === roll){
            return studentDetails[i]
        }
    }
    return null;
}

exports.addStudent =(data) =>{
    studentDetails.push(data);
    return data;
}

exports.putStudent = (roll,data) =>{
console.log("Data in service",data);
    for(let i =0; i<studentDetails.length; i++){

        if(studentDetails[i].Roll_No === roll){
            studentDetails[i].Name = data.Name;
            studentDetails[i].Class = data.Class;
            studentDetails[i].School = data.School;

            studentDetails[i].Subject = {
                "Hindi": data.Subject.Hindi,
                "English": data.Subject.English,
                "Telugu": data.Subject.Telugu,
                "Maths": data.Subject.Maths,
            }


         return studentDetails[i];
     }
    }
return null;
    
        
}

exports.patchStudent = (roll,data) =>{
    for(let i =0; i<studentDetails.length; i++){
        if(studentDetails[i].Roll_No === roll){
            studentDetails[i].Name = data.Name;
        }
        return studentDetails[i];
    }
    return null;

}

exports.deleteStudent = (roll) =>{
    for(let i =0; i<studentDetails.length; i++){
        if(studentDetails[i].Roll_No === roll){
            studentDetails.splice(i,1);
            return studentDetails;
        }
    }
    return null;
}