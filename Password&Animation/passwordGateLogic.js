/* Assign variable to icon and password elements in the html*/
let icon = document.getElementById('icon');
let password = document.getElementById('password');

/* If the icon is clicks show password while changing image then 
   if pressed again hide the password and change the image back
*/
icon.onclick = function() {
    if(password.type == "password") {
        password.type = "text";
        icon.src = "eye-open.png";
    }
    else {
        password.type = "password";
        icon.src = "eye-closed.png";
    }
};
/* Assign variables to the submition button, error elements from the html */
let submition = document.getElementById('submition');
let errorMsg = document.getElementById('error');
/* Assign a variable to the SitePassword*/
let sitePassword = "Retro4Life";

/* When the submission login button is pressed if the password 
   entered is the same as the sitePassword we move to the showcase.htmk
   file if not shows error message*/
submition.onclick = function() {
    if (password.value == sitePassword) {
        window.location.href = "showcase.html";
    }
    else {
        errorMsg.textContent = "Incorrect Password. Please Try Again.";
    }
};

/* If user is typing in the password box and without clicking away
   from the password box presses their enter key it acts like it hit the 
   button and lauches that function and checks the password
*/
password.onkeydown = function(keyPressed) {
    if(keyPressed.key == "Enter") {
        submition.onclick();
    }
};