const userEmail = document.getElementById('userEmail')
const userPassword = document.getElementById('userPassword')

const authBtn = document.getElementById('loginBtn')

const login = () => {
    const users = JSON.parse(localStorage.getItem('users')) || [];

    const user = users.find((item) => item.email == userEmail.value);

    if (userEmail.value == '' || userPassword.value == '') {
        alert('Input missing parameters');
    } else if (!user) {
        alert('account does not exist, Signup to continue');
    } else {
        console.log(userEmail.value);
        console.log(user.email);
        console.log(userPassword.value);
        console.log(user.password);
    
        if (userEmail.value == user.email && userPassword.value == user.password) {
            authBtn.innerHTML = 'Loading....'


            setTimeout(()=>{
                window.location.href =`./profile.html?email=${user.email}&name=${user.name}`;
            }, 3000)
        }else{
            alert('Incorrect details')
        }
    }
};