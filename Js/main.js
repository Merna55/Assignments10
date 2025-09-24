let signup = document.querySelector('#signupform')
let signupinputs = document.querySelectorAll('#signupform input')
let nameinput = document.getElementById('name')
let emailinput = document.getElementById('email')
let passwordinput = document.getElementById('password')

// login

let login = document.querySelector('#loginform')
let logininputs = document.querySelectorAll('#loginform input')
let msglogin = document.querySelector('.ErrorMsg')

// Home 

let username = document.querySelector('#username')
let signout = document.querySelector('#logout')
let users = []

function sayHello() {
  let user = JSON.parse(localStorage.getItem('loggedUser'))
  if (username) {

    let formattedName = user.name
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

    username.textContent = `Welcome ${formattedName}`;

  }
}
sayHello()

if(signout){
signout.addEventListener('click',logout )
}
function logout (){
  window.location.href='login.html'
}

if (login) {

  login.addEventListener('submit', (e) => {
    e.preventDefault()

    let isExist = isExixtUser(logininputs)
    if (isExist) {
      localStorage.setItem('loggedUser', JSON.stringify(isExist))
      window.location.href = 'home.html'
    } else {
      console.log('fail')
      msglogin.classList.remove('d-none')
    }
  })
}

function isExixtUser(inputs) {
  users = JSON.parse(localStorage.getItem('users'))

  let isExist = users.find((user) =>
    user.email.toLowerCase() === emailinput.value.toLowerCase() &&
    user.password === passwordinput.value
  )

  return isExist
}


if (signup) {
  signup.addEventListener('submit', (e) => {
    e.preventDefault()

    if (validationAllInput(signupinputs)) {
      console.log('sucess')

      let user = {
        name: nameinput.value.trim().toLowerCase(),
        email: emailinput.value.trim().toLowerCase(),
        password: passwordinput.value.trim(),
      }

      users.push(user)
      localStorage.setItem('users', JSON.stringify(users))

      window.location.href = 'login.html'
    }
  })
}

function validationAllInput(inputs) {

  let regex = {
    name: /^[a-zA-Z\u0600-\u06FF\s]{2,50}$/,
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$#!%*?&])[A-Za-z\d@$#!%*?&]{6,}$/,
  }

  let flagvalid = true;

  inputs.forEach(input => {

    let span = input.nextElementSibling
    span.textContent = ''
    input.classList.remove('is-invalid')

    if (input.value.trim() === '') {
      input.classList.add('is-invalid')
      span.textContent = `${input.id} is required`

      flagvalid = false
    } else if (!regex[input.id].test(input.value.trim())) {
      if (input.id == 'name') {
        span.textContent = 'Name must be greeter than 2 char'
      } else if (input.id == 'email') {
        span.textContent = 'Email must be example @gmail.com'
      } else if (input.id == 'password') {
        span.textContent = 'Password must contain uppercase, lowercase, number, and be at least 6 characters'
      }
      flagvalid = false
    }

  });
  return flagvalid

}


