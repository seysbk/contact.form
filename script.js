'use strict'

//DOM selection

const errorMessages = document.querySelectorAll('p')
const firstName = document.getElementById('firstName')
const lastName = document.getElementById('lastName')
const email = document.getElementById('email')
const queryType = document.getElementsByName('query')
const message = document.getElementById('message')
const consent = document.getElementById('consent')
const submitButton = document.getElementById('button')
const inputBoxes = document.querySelectorAll('input')
const modal = document.querySelector('.modal')
console.log(queryType)


// check for submit cllck 

submitButton.addEventListener(
    'click', function(){

        if (firstName.value===""){
            errorMessages[0].style.display="block";
            firstName.style.borderColor="hsl(0, 66%, 54%)";
        }
        else{
            firstName.style.borderColor="hsl(186, 15%, 59%)";
            errorMessages[0].style.display="none";
        }

        if (lastName.value===""){
            errorMessages[1].style.display="block";
            lastName.style.borderColor="hsl(0, 66%, 54%)";
        }
        else {
            errorMessages[1].style.display="none";
            lastName.style.borderColor="hsl(186, 15%, 59%)";
        }

        if (email.value===""){
            email.style.borderColor="hsl(0, 66%, 54%)";
            errorMessages[2].style.display="block";
        }
        else{
            errorMessages[2].style.display="none";
            email.style.borderColor="hsl(186, 15%, 59%)";
        }

        //radio button click check
        let selected=false;
        for (let radio of queryType){
            if (radio.checked){
                selected=true;
                break;
            }
        }
        errorMessages[3].style.display=selected? "none":"block";

        if (message.value===""){
            message.style.borderColor="hsl(0, 66%, 54%)";
            errorMessages[4].style.display="block"
        }
        else {
            errorMessages[4].style.display="none";
            message.style.borderColor="hsl(186, 15%, 59%)";
        }

        if (!consent.checked){
            errorMessages[5].style.display="block";
        }
        else{
            errorMessages[5].style.display="none";
        }

        //clearing screen to indicate success
        for  (let elments of errorMessages){
            if (elments.style.display==="none"){
                firstName.value=""
                lastName.value=""
                email.value=""
                message.value=""
                consent.checked=""
                elments.style.display="none"

                for (let inputBox of inputBoxes){
                    inputBox.style.borderColor="hsl(186, 15%, 59%)"
                }

                for (let radio of queryType){
                    radio.checked=""
                }

                //show success modal
                modal.style.display="flex"

                //hide after 5s (5000ms)
                setTimeout( ()=> {
                    modal.style.display="none";
                }, 5000)

            }
        }

    }
)