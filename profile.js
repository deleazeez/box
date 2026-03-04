const params = new URLSearchParams(window.location.search)

console.log(params.get('name'))

document.getElementById('nameHolder').innerHTML = params.get('name')
document.getElementById('emailHolder').innerHTML = params.get('email')