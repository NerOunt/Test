function ValidateForm(id){
    console.log('validating');
    const
        secondnameInput = document.getElementById("secondname"),
        emailInput = document.getElementById("email"),
        loginInput = document.getElementById("login"),
        passInput = document.getElementById("password"),
        passcheckInput = document.getElementById("password-check");
    if (id==="name") {
        const nameInput = document.getElementById(id)
        let img =document.getElementById("name-check-image");
        if (nameRegex.test(nameInput.value)) {
            img.setAttribute('src', 'accept.png');
            img.classList.replace("not-validated", "validated");
        }
        else{
            img.setAttribute('src', 'decline.png');
            img.classList.replace("not-validated", "validated");
        }
        return;
    }
    if (id==="lastname") {
        const lastnameInput = document.getElementById("lastname");
        let img =document.getElementById("lastname-check-image");
        if(nameRegex.test(lastnameInput.value)){
            img.setAttribute('src', 'accept.png');
            img.classList.replace("not-validated", "validated");
        }
        else{
            img.setAttribute('src', 'decline.png');
            img.classList.replace("not-validated", "validated");
        }
        return;
    }
    if (id==="secondname") {
        const secondnameInput = document.getElementById("secondname");
        let img =document.getElementById("secondname-check-image");
        if(nameRegex.test(secondnameInput.value)){
            img.setAttribute('src', 'accept.png');
            img.classList.replace("not-validated", "validated");
        }
        else{
            img.setAttribute('src', 'decline.png');
            img.classList.replace("not-validated", "validated");
        }
        return;
    }
    if (id==="email") {
        const emailInput = document.getElementById("email");
        let img =document.getElementById("email-check-image");
        if(emailRegex.test(emailInput.value)){
            img.setAttribute('src', 'accept.png');
            img.classList.replace("not-validated", "validated");
        }
        else{
            img.setAttribute('src', 'decline.png');
            img.classList.replace("not-validated", "validated");
        }
        return;
    }
    if (id==="password") {
        const passwordInput = document.getElementById("password");
        let img =document.getElementById("password-image");
        if(passwordRegex.test(passwordInput.value)){
            img.setAttribute('src', 'accept.png');
            img.classList.replace("not-validated", "validated");
        }
        else{
            img.setAttribute('src', 'decline.png');
            img.classList.replace("not-validated", "validated");
        }
        return;
    }
    if (id==="password-check") {
        const passwordInput = document.getElementById("password");
        const passcheckInput = document.getElementById("password-check");
        let img =document.getElementById("password-check-image");
        if(passcheckInput.value!=="" && passcheckInput.value===passwordInput.value){
            img.setAttribute('src', 'accept.png');
            img.classList.replace("not-validated", "validated");
        }
        else{
            img.setAttribute('src', 'decline.png');
            img.classList.replace("not-validated", "validated");
        }
        return;
    }
}

const nameRegex = /^[A-ZА-Я][a-zа-яё]*$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
const emailRegex = /^[A-Za-z\d]*@([A-Za-z\d]*\.)+[a-z]*$/;

