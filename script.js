const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("length-value");
const generateButton = document.getElementById("generate-button");
const upperCaseInput = document.getElementById("include-uppercase") ; 
const lowerCaseInput = document.getElementById("include-lowercase") ;
const symbolsCheckedInput = document.getElementById("include-symbols") ; 
const numbersCaseInput = document.getElementById("include-numbers") ;
const displayPassWord = document.getElementById("display-password") ; 
const progressBar = document.getElementById("progress") ; 
const passWordStrengthText = document.getElementById("password-strength") ; 
const copyWrapper = document.getElementById("copy-wrapper") ; 
const copyButton = document.getElementById("copy-btn") ; 

const uppercaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercaseLetters = "abcdefghijklmnopqrstuvwxyz";
const numberCharacters = "0123456789";
const symbolCharacters = "!@#$%^&*()-_=+[]{}|;:,.<>?/";

lengthSlider.addEventListener("input", () => {
  lengthValue.textContent = lengthSlider.value ;
});

const updateStrengthBar = (finalPassWord) => {
    const passwordLength = finalPassWord.length ; 
    const hasUpperCase = /[A-z]/.test(finalPassWord) ; 
    const hasLowerCase = /[a-z]/.test(finalPassWord) ; 
    const hasNumbers = /[1-9]/.test(finalPassWord) ; 
    const hasSymbols = /[!@#$%^&*()-_=+[\]{}|;:,.<>?]/.test(finalPassWord) ; 

    let strengthScore = 0 ;

    // Minimum Score Is 40 , Choosing Minimum Here . 
    strengthScore = Math.min(passwordLength * 2, 40) ; 

    if (hasUpperCase) strengthScore += 15 ; 
    if (hasLowerCase) strengthScore += 15 ; 
    if (hasNumbers) strengthScore += 15 ; 
    if (hasSymbols) strengthScore += 15 ; 

    if(finalPassWord.length < 8) {
        // limiting to 40 as max score for small passWords . 
        strengthScore = Math.min(strengthScore, 40) ; 
    }

    const safeScore = Math.max(5, Math.min(100, strengthScore)) ; 
    progressBar.style.width = safeScore + "%" ; 

    let barColor = "" ; 
    let strengthLabelText = "" ; 

    if (strengthScore < 40) {
        barColor = "#fc8181" ; 
        strengthLabelText = "Weak"
    } else if (strengthScore < 70) {
        barColor = "#fbd38d" ; 
        strengthLabelText = "Medium" ; 
    } else { 
        barColor = "#68d391" ; 
        strengthLabelText = "Strong" ; 
    }

    progressBar.style.backgroundColor = barColor ; 
    passWordStrengthText.textContent = strengthLabelText ; 
}

const newlyCreatedPassWord = ( length , upperCase, lowerCase , numbers , symbols ) => {
    let allCharacters = "" ; 

    if(upperCase) allCharacters += uppercaseLetters ; 
    if(lowerCase) allCharacters += lowercaseLetters ; 
    if(numbers) allCharacters += numberCharacters ; 
    if(symbols) allCharacters += symbolCharacters ;  

    let finalPassword = "" ; 

    for (let i = 0 ; i < length ; i++) {
        let randomIndex = Math.floor(Math.random() * allCharacters.length) ; 

        finalPassword += allCharacters[randomIndex] ; 
    }

    updateStrengthBar(finalPassword) ;  
    return finalPassword ; 
}

const createUserSpecifiedPassWord = () => {
    const passwordLength = Number(lengthSlider.value) ; 
    const upperCaseChecked = upperCaseInput.checked ; 
    const lowerCaseChecked = lowerCaseInput.checked ; 
    const numbersChecked = numbersCaseInput.checked ; 
    const symbolsChecked = symbolsCheckedInput.checked ; 

    if(!upperCaseChecked && !lowerCaseChecked && !numbersChecked && !symbolsChecked) {
        alert("Please Check AtLeast One Box ⚠️") ; 
        return ; 
    }
    
    const passWordGeneRated = newlyCreatedPassWord(passwordLength, upperCaseChecked, lowerCaseChecked, numbersChecked, symbolsChecked) ; 

    displayPassWord.value = passWordGeneRated ; 
};

generateButton.addEventListener("click", createUserSpecifiedPassWord);

document.addEventListener("DOMContentLoaded", createUserSpecifiedPassWord) ; 

const showSuccess = () => {
    copyButton.classList.remove("fa-regular", "fa-copy") ; 
    copyButton.classList.add("fa-solid", "fa-check") ; 
    copyButton.style.color = "#48bb78" ; 

    setTimeout(() => {
        copyButton.classList.remove("fa-solid", "fa-cherck") ; 
        copyButton.classList.add("fa-regular", "fa-copy") ; 
        copyButton.style.color = "#7d848e" ; 
    }, 1500)
}

copyWrapper.addEventListener("click", () => {

    if(!displayPassWord.value) return ; 

    navigator.clipboard.writeText(displayPassWord.value).then(() => {
        showSuccess() ; 
    }).catch((err) => {
        alert(err) ; 
    })
})