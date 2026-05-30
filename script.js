const form = document.getElementById("form");
const firstName = document.getElementById("first-name");
const lastName = document.getElementById("last-name");
const email = document.getElementById("email");
const password = document.getElementById("password");
form.addEventListener("submit", (e) => {
    e.preventDefault();
    validateInputs();
});
const validateInputs = () => {
    const firstNameValue = firstName.value.trim();
    if(firstNameValue === "") {
        setError(firstName, "First name cannot be empty");
    } else {
        setSuccess(firstName);

    }
    const lastNameValue = lastName.value.trim();
    if(lastNameValue === "") {
        setError(lastName, "Last name cannot be empty");
    } else {
        setSuccess(lastName);
    }
    const emailValue = email.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(emailValue === "") {
        setError(email, "Email cannot be empty");
    }
    else if (!emailRegex.test(emailValue)) {
        setError(email, "Email is not valid");
    }
    
    else {
        setSuccess(email);
    }
    const passwordValue = password.value.trim();
    if(passwordValue === "") {
        setError(password, "Password cannot be empty");
    } else {
        setSuccess(password);
    }

}
const setError = (element, message) => {
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector(".error-message");  
    errorDisplay.innerText = message;
    inputControl.classList.add("error");
    inputControl.classList.remove("success");
}
const setSuccess = (element) => {
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector(".error-message");
    errorDisplay.innerText = "";
    inputControl.classList.add("success");
    inputControl.classList.remove("error");
}