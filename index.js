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
    
    
    
})