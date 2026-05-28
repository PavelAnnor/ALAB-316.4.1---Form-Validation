//the error display container for registration
const errorDisplayContainer1 = document.getElementById('errorDisplay1');




//registration form
const registrationForm = document.getElementById("registration");

//login form
const loginForm = document.getElementById("login");

console.log(localStorage)

//registration form fields
const registrationUserName = registrationForm.elements[0];
const registrationEmail  = registrationForm.elements[1];
const registrationPassword = registrationForm.elements[2]
const registrationRepeatPassword = registrationForm.elements[3]
const registrationCheckbox = registrationForm.elements[4]
const registrationSubmitButton = registrationForm.elements[5]

//log in formfields
const loginUsername =  loginForm.elements[0]
const loginPassword = loginForm.elements[1]
console.log(loginUsername)



/* array of error messageObjs
id
message: What is actually displayed in the container
used: To track if the message is already beign displayed so we dont duplicate messages*/
const errorMessages = [

    //for username
    {id: 'err0',message: "Username must contain 2 unique characters", used:false},
    {id: 'err1',message: "Username cannot include white spaces or special characters",used:false},
    {id: 'err10', message: "Username must be at least 4 characters long ", used:false},

    //for email
    {id: 'err2', message: "Email cannot contain '@example.com", used:false},
    {id:'err12', message: "Email is invalid", used:false},

    //for password
    {id: 'err3', message: "Password must contain one uppercase letter", used:false},
    {id: 'err4', message: "Password must contain one lowerrcase letter", used:false},
    {id: 'err5', message: "Password must contain one number", used:false},
    {id: 'err6', message: "Password must contain one special character", used:false},
    {id: 'err7', message: "Password cant contain 'password' ", used:false},
    {id: 'err8', message: "Password cant contain username", used:false},
    {id: 'err11', message: "Password must be at least 12 characters long ", used:false},

    ///for repeat password
    {id: 'err9', message: "Passwords must match", used:false},


    //[13]
    {id: 'err13', message: "That Username already exists", used:false},

    {id: 'err14', message: "That Username doesn't exists", used:false},
    {id: 'err15', message: "Incorrect Password", used:false},
]

//put focus on registration  field
registrationUserName.focus()

///wrap in an arrow fucntion to stop fucntion from immedialty running when page loads
registrationUserName.addEventListener('change', () => validateUserName(registrationUserName))
registrationEmail.addEventListener('change',()=>validateEmail(registrationEmail))
registrationPassword.addEventListener('change',()=>validatePassword(registrationPassword))
registrationRepeatPassword.addEventListener('change',()=>validateRepeatPassword())
registrationForm.addEventListener('submit',validateForm)


//for log in form
loginUsername.addEventListener('change',validateLoginUserName)
loginPassword.addEventListener('change',validateLoginPassword)
loginForm.addEventListener('submit',validateLoginForm)



function validateForm(event){

    event.preventDefault()
    if(validateUserName(event.target[0])&& validateEmail(event.target[1]) && validatePassword(event.target[2]) &&validateRepeatPassword(event.target[3])){
        console.log('Form is all good')
        let modifedUserName = event.target[0].value.toLowerCase()
        let modifedeEmail = event.target[1].value.toLowerCase()
        localStorage.setItem("username",modifedUserName)
        localStorage.setItem("email", modifedeEmail)
        localStorage.setItem("password", event.target[2].value)
        registrationForm.reset()
        console.log(localStorage)
        event.target[0].style.backgroundColor = ""
        event.target[1].style.backgroundColor = ""
        event.target[2].style.backgroundColor = ""
        event.target[3].style.backgroundColor = ""
        loginForm.reset()
         for(i of loginForm.elements)
            i.style.backgroundColor = ""
        return 
    }
    console.log(`Form is not good`)
    return 
    

}

function validateLoginForm(event){

    
    let str = "Successfully Logged In."
    event.preventDefault()
    if(validateUserName && validateLoginPassword){

         //default the checkbox to checked
        if(loginForm.elements[2].checked)
            str += " You will remain Logged in."
        window.alert(str)
        loginForm.reset()
        registrationForm.reset()
        for(i of registrationForm.elements)
            i.style.backgroundColor = ""
        loginPassword.style.backgroundColor = ""
        loginUsername.style.backgroundColor = ""
        errorDisplayContainer1.style.display = "none"
        errorDisplayContainer1.innerHTML = ""

   

    }

   
}


// 1) REGISTRATION FORM USERNAME VALIDATION:
function validateUserName(userName){

    let valid = true;
    const regex = /^[a-zA-Z0-9]*\s{0}$/ 

    //The username cannot be blank (Done in HTML with required)
   
    //The username must be at least four characters long
    if(userName.value.length<4){
        console.log("Username must be 4 charcters or more")
        addMessagetoErrorDisplay(errorMessages[2])
        valid = false;
    }else{
        if(errorMessages[2].used===true)
            removeErrorMessage(errorMessages[2].id)
    }

    //if it fails the test (whitespaces or special chracters present)
    if(!regex.test(userName.value)){
        console.log("Username cannot include white spaces or special characters")
        addMessagetoErrorDisplay(errorMessages[1])
        valid = false;  
    }else{
        if(errorMessages[1].used===true)
            removeErrorMessage(errorMessages[1].id)
       
    }

    //The username must contain at least two unique characters.
    if(!twoUniqueCharacters(userName.value)){ 
        console.log('Username must contain 2 unique characters')
        addMessagetoErrorDisplay(errorMessages[0])
        valid = false;
    }
    else{
        //this if is to avoid errors when calling document.getElementbyId, if the error message has been used
        //an h1 with that id exists, so i can safely remove it 
        if(errorMessages[0].used===true)
            removeErrorMessage(errorMessages[0].id)  
    }

    //if this username is present in local storage
    if(localStorage.getItem("username") === userName.value.toLowerCase()){
        valid = false;
        console.log("That username already exists. Please Choose a different one")
        addMessagetoErrorDisplay(errorMessages[13])
    }
    else{
        if(errorMessages[13].used===true)
            removeErrorMessage(errorMessages[13].id)  
    }


    if(valid){
        userName.style.backgroundColor = '#b6eed0'
        return true
    }
    userName.style.backgroundColor = '#efa59b'
    return false
}


//2) REGISTRATION FORM EMAIL VALIDATION
function validateEmail(email){

    let valid = true

    //The email must be a valid email address (Done in HTML with input type = email)

    //The email must not be from the domain "example.com."
    const regex1 = /@example\.com/
    const regex2 = /@\S*\.com$/
    //if it contains @example.com
    if(regex1.test(email.value)){
        console.log("Contains '@example.com'")
        addMessagetoErrorDisplay(errorMessages[3]) 
        valid = false;
    }
    else{
        if(errorMessages[3].used===true)
            removeErrorMessage(errorMessages[3].id)
    }
    //if it doesnt contain @____.com
    if(!regex2.test(email.value)){
        console.log("Invalid Email")
        addMessagetoErrorDisplay(errorMessages[4]) 
        email.style.backgroundColor = '#efa59b'
        valid = false;
    }
    else{
        if(errorMessages[4].used===true)
            removeErrorMessage(errorMessages[4].id)
       email.style.backgroundColor = '#b6eed0'
    }

    if(valid){
        email.style.backgroundColor = '#b6eed0'
        return true
    }
    email.style.backgroundColor = '#efa59b'
    return false

}

function validatePassword(pw){
    let valid = true;

     //check for length
    if(pw.value.length<12){
        console.log("Password must be 12 charcters or more")
        addMessagetoErrorDisplay(errorMessages[11])
        valid = false

    }else{
         if(errorMessages[11].used===true)
            removeErrorMessage(errorMessages[11].id)
    }

    let regexArr = [
        {reg:/[A-Z]/, mes: errorMessages[5] },//upercase
         {reg:/[a-z]/, mes: errorMessages[6]  },//lowercase
          {reg:/[0-9]/, mes: errorMessages[7]  }, //number
           {reg:/[\W]/, mes: errorMessages[8]  }, //special char
    ];

    regexArr.forEach(
        (regexObj)=> 
        {    //if it fails this regex test
            if (regexObj.reg.test(pw.value) === false) {
               
              console.log(regexObj.mes.message);
              addMessagetoErrorDisplay(regexObj.mes);
              valid = false
  
            } else {
              if (regexObj.mes.used === true)
                removeErrorMessage(regexObj.mes.id);
            }
        }

    );

     //pw cant inldue 'password'
     if(pw.value.toLowerCase().includes("password")) {
       console.log(`Password cannot include 'password'`);
       addMessagetoErrorDisplay(errorMessages[9]); 
       valid = false;
     }else {
       if (errorMessages[9].used === true) removeErrorMessage(errorMessages[9].id); 
    }
    //pw cant contain user name
    if(pw.value.includes(registrationUserName.value) && registrationUserName.value!=""){
        console.log(`Password cannot include your username`)
        addMessagetoErrorDisplay(errorMessages[10])
        valid = false;
    }else {
       if (errorMessages[10].used === true) removeErrorMessage(errorMessages[10].id);  
    }

    //if first pw is valid 
    if(valid){
        if(registrationRepeatPassword.value!="")//and 2nd is non empty check if they match
            validateRepeatPassword()
        pw.style.backgroundColor = '#b6eed0'
        return true
    }

    //if first pw is invalid
    if(!valid){
         if(registrationRepeatPassword.value!="")
            validateRepeatPassword()
    }
    pw.style.backgroundColor = '#efa59b'
    return false

}

function validateRepeatPassword(){

    let valid = true
    if(registrationRepeatPassword.value!==registrationPassword.value){ 
        console.log('Passwords dont match');
        addMessagetoErrorDisplay(errorMessages[12]);
        valid = false;
    }else {
       if (errorMessages[12].used === true) removeErrorMessage(errorMessages[12].id);
    }

    if(valid){
        registrationPassword.style.backgroundColor= '#b6eed0'
        registrationRepeatPassword.style.backgroundColor = '#b6eed0'
        return true
    }
    registrationRepeatPassword.style.backgroundColor = '#efa59b'
    registrationPassword.style.backgroundColor = '#efa59b'
    return false


}

function validateLoginUserName(){

    //if the inputed username exsits in local storage
    if(localStorage.getItem("username")===loginUsername.value.toLowerCase()){
        loginUsername.style.backgroundColor = '#b6eed0'
        return true 
    }

    loginUsername.style.backgroundColor = '#efa59b'
    console.log("That username doesnt exists")
    return false
}


function validateLoginPassword(){
    
   
    
    //if the inputed password mathches the one in local storage
    if(localStorage.getItem("password")===loginPassword.value){
        loginPassword.style.backgroundColor = '#b6eed0'
        console.log("pw exits")
        
        return true 
    }

    loginPassword.style.backgroundColor = '#efa59b'
    console.log("Incorrect Password");
    return false
    
}



//fucntion to add error message 
function addMessagetoErrorDisplay(messageObj,){



  let m = document.createElement("h1");
  if (messageObj.used === false) {
    m.textContent = messageObj.message;
    m.id = messageObj.id
    messageObj.used = true; //so we dont have duplicate messages
    errorDisplayContainer1.appendChild(m);
  }

  errorDisplayContainer1.style.display = "flex"
}


//fucntion to remove error message
function removeErrorMessage(messageid){
    console.log("Trying to remove:", messageid) 
    const message = document.getElementById(messageid)
    errorMessages.find((element)=> element.id === messageid).used= false;
    errorDisplayContainer1.removeChild(message)
    
    if(!errorDisplayContainer1.hasChildNodes()){
       errorDisplayContainer1.style.display = "none";
    }
   

}


//helper function to test for two unqiue characters
function twoUniqueCharacters(word){

    //convert to a set to eliminate duplicate characters
    if(new Set(word).size<2)
        return false
    return true 

}