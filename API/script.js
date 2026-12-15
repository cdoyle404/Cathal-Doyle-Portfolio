fetch('https://reqres.in/api/users')
.then(res => res.json())

const but = document.getElementById('submitButton');

function buttonClick(but){
    alert("Button Works I Guess");
}