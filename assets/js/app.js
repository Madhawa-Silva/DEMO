let heading=document.getElementById("greet_message")

let userName=document.getElementById("txt_userName")

function setUserName(){
    console.log("saman");

    heading.textContent += " "+userName.value;
    
}

