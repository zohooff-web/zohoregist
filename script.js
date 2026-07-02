document.getElementById("registerForm").addEventListener("submit", function(e){

e.preventDefault();

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;

alert(
"Registration Successful!\n\nWelcome "+name+
"\n\nToday's Live Class link will be shared before the session to:\n"+email
);

this.reset();

});