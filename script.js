function login(){

    let user = document.getElementById("username").value;
    let pass = document.getElementById("pass").value;
    let msg = document.getElementById("error-msg");

   if(user === "Hasam" && pass === "1234"){

    window.location.href = "dashboard.html";

}
else if(user === "admin" && pass === "admin123"){

    window.location.href = "admin.html";

}
else{

    msg.innerHTML = "❌ Invalid Username or Password";
    msg.style.color = "red";
    msg.style.textAlign = "center";
    msg.style.marginTop = "10px";

}
}
function togglePass(){
    let p = document.getElementById("pass");

    if(p.type === "password"){
        p.type = "text";
    }else{
        p.type = "password";
    }
}
function logout(){
   window.location.href="index.html";
}