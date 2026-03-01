function login(){

let user=document.getElementById("username").value;
let pass=document.getElementById("password").value;

if(user !== "" && pass === "1234"){
window.location="universities.html";
}
else{
alert("Wrong password");
}

}
