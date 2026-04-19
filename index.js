function submitForm(event) {
    event.preventDefault();
    const fullName = document.getElementById("fname").value
    const email = document.getElementById("email").value
    const mobile = document.getElementById("mobile").value
    const isValidMobile = /^[6-9]\d{9}$/;
    if (!isValidMobile.test(mobile)) {
        alert("Please Enter Valid Mobile Number")
        return
    }
    const password = document.getElementById("password").value
    const isValidPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/
    if (!isValidPassword.test(password)) {
        alert("please Enter Valid Password")
        return
    }
    const selectGender = document.querySelector('input[name="gender"]:checked')
    if (!selectGender) {
        alert("Please select Gender")
        return
    } 
        const gender = selectGender.value


    const maskMobile = "******" + mobile.slice(-4);

    const pe = document.getElementById("pe")
    const li1 = document.createElement("li")
    li1.textContent = fullName;
    const li2 = document.createElement("li")
    li2.textContent = email;
    const li3 = document.createElement("li")
    li3.textContent = maskMobile;
    const li5 = document.createElement("li")
    li5.textContent = gender

    pe.appendChild(li1)
    pe.appendChild(li2)
    pe.appendChild(li3)
    pe.appendChild(li5)
    
}

function resetForm(){
    document.querySelector("form").reset();
    document.getElementById("pe").innerHTML=""
}

