function myform(){
    let fullname = document.getElementById("fullname").value;
    let email = document.getElementById("email").value;
    let pass = document.getElementById("pass").value;
    let pass2 = document.getElementById("pass2").value;

    if(fullname == null || fullname == ""){
        alert(`Fullname cannot be empty!`);
        return false;
    }
    if(email == null || email == ""){
        alert(`Email cannot be empty!`);
        return false;
    }
    if(pass == null || pass == ""){
        alert(`Password cannot be empty!`);
        return false;
    }

    alert(`Dear ${fullname}, your registered email address is ${email} while your password is ${pass}.`);
}

function check(){
    let password = document.getElementById("pass").value;
    let password2 = document.getElementById("pass2").value;

    if(!password2 == password){
        document.getElementById("error").textContent = "Password does not match!";
        document.getElementById("error").style.color = "red";
    } else{
        document.getElementById("error").textContent = "Password matches correctly.";
        document.getElementById("error").style.color = "green";
    }
}