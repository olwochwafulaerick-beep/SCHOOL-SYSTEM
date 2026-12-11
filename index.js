document.addEventListener("DOMContentLoaded",function(){
    document.getElementById("admin-section").addEventListener("click",function(){
        document.getElementById("admin-navigation").style.display = "block";
    })

    document.getElementById("admit-new-student").addEventListener("click",() => {
        document.getElementById("student-admission-form").style.display = "block"
        document.getElementById("admin-navigation").style.display = "none";
    })

    document.getElementById("employ-new-tutor").addEventListener("click",() => {
        document.getElementById("tutors-employment-form").style.display = "block";
        document.getElementById("admin-navigation").style.display = "none";
        document.getElementById("student-admission-form").style.display = "none"
    })

    document.getElementById("students-section").addEventListener("click",() => {
        document.getElementById("student-records-table").style.display = "block";
        document.getElementById("admin-navigation").style.display = "none";
        document.getElementById("student-admission-form").style.display = "none"

    })

    const studentrecords = [];
    const teachersrecords = [];

    localStorage.setItem('student-database',studentrecords)
    
    function collectstudentdata(){
        const studentName = document.getElementById("student-name").value;
        const studentStream = document.getElementById("student-stream").value;
        const studentAge = document.getElementById("student-age").value;
        const parentContact = document.getElementById("parent-contact").value;

        console.log(studentName)

        const studentnamecell = document.createElement("td");
        const studentstreamcell = document.createElement("td");
        const studentagecell = document.createElement("td");
        const studentcontactcell = document.createElement("td");

        
        const personStudent = {
            studentName : studentName,
            studentStream : studentName,
            studentAge : studentAge,
            parentContact : parentContact
            
        }

        studentnamecell.innerText = personStudent.studentName;
        studentstreamcell.innerText = personStudent.studentAge;
        studentagecell.innerText = personStudent.studentAge;
        studentcontactcell.innerText = personStudent.parentContact;


        studentrecords.unshift(personStudent)

        
        
        


        const kastudent = document.createElement("tr")

        kastudent.appendChild(studentnamecell);
        kastudent.appendChild(studentstreamcell);
        kastudent.appendChild(studentagecell);
        kastudent.appendChild(studentcontactcell);

        document.getElementById("student-database").appendChild(kastudent);
    }

    document.getElementById("submit-student-form").addEventListener("click",function(){
        collectstudentdata();
    
        
    })

    



    
    
    
    
})