let passLength = document.getElementById("passLength");
let pass = document.getElementById("pass");
let SAVE = document.getElementById("SAVE");


const generatePassword = (len) => {
    const lowerAlphabet = "abcdefghijklmnopqrstuvwxyz";
    const upperAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const number = "0123456789"
    const symbol = "!@#$%&?*/:;.,"

    const data = lowerAlphabet + upperAlphabet + number + symbol
    let generator = "";
    for (let index = 0; index < len; index++) {
        generator += data[~~(Math.random() * data.length)];
    }
    return generator
}

const Generate = () => {
    const newPassword = generatePassword(passLength.value);
    pass.value = newPassword
    setTimeout(() => {
    alert('pass masuk')  
    }, 500);
}
const Save = () => {
    alert("berhasil di save")
    SAVE.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent('password saya: ' + pass.value))
    SAVE.setAttribute('download', 'MyPasswordGeneratorLOG.txt')
    setTimeout(() => {
        
    }, 500);
}