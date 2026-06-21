function calAge(){
    var bday = document.getElementById("bday").value
    var dateRn = document.getElementById("dateRn").value

    const birthD = new Date(bday);
    const currentD = new Date(dateRn);

    var age = currentD.getFullYear() - birthD.getFullYear();
    var month = currentD.getMonth() - birthD.getMonth();

    if (currentD.getMonth() < birthD.getMonth()){
        age--;
    }
    else if (currentD.getMonth() === birthD.getMonth() && currentD.getDate() < birthD.getDate()){
        age--;
    }
    
    if (age < 0){
        document.getElementById("currentAge").innerHTML="Current date cannot be before your birthday.";
    }
    else{
        document.getElementById("currentAge").innerHTML="Your age is: " + age + " years old";
    }
}