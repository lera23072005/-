const loginInput = document.querySelector('.login')
const passwordInput = document.querySelector('.password')
const fullnameInput = document.querySelector('.fullname')
const phoneInput = document.querySelector('.phone')
const emailInput = document.querySelector('.email') 

const buttonInput = document.querySelector('.button') 

buttonInput.addEventListener('click', (event) => {
    event.preventDefault() 
    
    
    const user = {
        login: loginInput.value,
        password: passwordInput.value,
        fullname: fullnameInput.value,
        phone: phoneInput.value,
        email: emailInput.value 
    }
    
    console.log(user)
    alert(`${user.fullname}, вы успешно зарегистрировались`);
})