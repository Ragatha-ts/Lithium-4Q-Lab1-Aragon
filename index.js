function validateForm(){
    let name = document.forms["checkout-form"]["user"].value;
    document.forms["checkout-form"]["user"].value = user.trim();
    if(user.trim() === ""){
        alert("Name is empty");
        return false;
    }
}