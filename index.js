const userName = document.getElementById('userName');
const userEmail =  document.getElementById('userEmail');
const userPassword = document.getElementById('userPassword');

const storeUser = (user) => {
    const users =JSON.parse(localStorage.getItem('users')) || [];
    users.push(user);
    

    localStorage.setItem('users', JSON.stringify(users));
};

const handleSignUp = ()=>{
    const users = JSON.parse(localStorage.getItem('users')) || [];

    const userExist = users.find((item) => item.email == userEmail.value);

    if (
        userName.value == '' ||
        userEmail.value == '' ||
        userPassword.value == ''
    ) {
        alert('You have a missing input value');
    }else if (userExist) {
        alert('Email already used');
    } else {
        const user = {
            name: userName.value,
            email: userEmail.value,
            password: userPassword.value,
        };

        storeUser(user);
        document.getElementById('authbtn').innerHTML = 'Loading...';

        setTimeout(() => {
            document.getElementById('form').reset();
            window.location.href = './signin.html';
        }, 4000);

        // userEmail.value = ''
        // userName.value = ''
        // userPassword = ''
    }
};

document.getElementById('authbtn').addEventListener('click', (e) => {
    e.preventDefault();

    handleSignUp();
});


    
    
