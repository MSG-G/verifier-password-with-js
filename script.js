var myInput = document.getElementById("pwd")
var letter = document.getElementById("letter")
var capital = document.getElementById("capital")
var number = document.getElementById("number")
var length = document.getElementById("length")

//lorsque l'utilisateur clique sur le champ du mot de passe, affiche la boite de message

myInput.onfocus = function (){
    document.getElementById("message").style.display = "block"
}

//lorsque l'utilisateur clique en dehors du champs mot de passe, affiche la boite de message


myInput.onblur = function(){
    document.getElementById("message").style.display = "none"
}

//lorsque l'utilisateur commenc a taper quelque chose dans le champs mot de passe

myInput.onkeyup = function(){
    //valider les lettres minuscules
     
    if(myInput.value.match(/[a-z]/g)){
        //si le mot de passe contient une lettre minuscules, enlever la classe "invalid et ajouter la classe valid"
        letter.classList.remove("invalid")
        letter.classList.add("valid")
    }else{
        //si non, enlever la classe "valid" et ajouter la classe "invalid"
        letter.classList.remove("valid")
        letter.classList.add("invalid")
    }
    //valider les lettres majuscules
    var upperCaseLetters = /[A-Z]/g
    if(myInput.value.match(upperCaseLetters)){
        //si le mot de passe contient une lettre majuscules, enlever la classe "invalid et ajouter la classe valid"
        capital.classList.remove("invalid")
        capital.classList.add("valid")
    }else{
        //si non, enlever la classe "valid" et ajouter la classe "invalid"
        capital.classList.remove("valid")
        capital.classList.add("invalid")
    }
    //valider les nombres
    var numbers = /[0-9]/g
    if(myInput.value.match(numbers)){
        //si le mot de passe contient un chiffre, enlever la classe "invalid et ajouter la classe valid"
        number.classList.remove("invalid")
        number.classList.add("valid")
    }else{
        //si non, enlever la classe "valid" et ajouter la classe "invalid"
        number.classList.remove("valid")
        number.classList.add("invalid")
    }
    //valider la longueur
    
    if(myInput.value.length >= 8){
        //si le mot de passe contient minimum 8 lettres, enlever la classe "invalid et ajouter la classe valid"
        length.classList.remove("invalid")
        length.classList.add("valid")
    }else{
        //si non, enlever la classe "valid" et ajouter la classe "invalid"
        length.classList.remove("valid")
        length.classList.add("invalid")
    }
}