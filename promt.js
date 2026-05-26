// let username = prompt('What is your username?')
// console.log(username)

// let asd = prompt('What is your plan after joining our web site')
// console.log(asd)

// let hobby = prompt('What is your hobby')
// console.log(hobby)

// alert('Your username ais ' + username)

// alert('Your plan after joining our site ' + asd)

// alert( 'Your hobby is ' + hobby)






// let ishero = confirm('Ты тот самый герой?')
// alert(ishero)

// let isfriend = confirm('Ты мой друг?')
// alert(isfriend)

// let isuncle = confirm('Ты мой дядя?')
// alert(isuncle)





// let age = 12
// let bilet = false

// if( age >= 12 &&  bilet) {
//     alert('kirish mumkn')
// }
// else{
//     alert('kirish mumkn mas')
// }

// let parol = false
// let login = true

// if(parol || login) {
//     console.log('Tizimga kirish')
// } else {
//     console.log('tizimga kirish taqiqlanadi')
// }


// let total = 0 
// let son = 1
// while (son <= 50) {
//     console.log(son)
//     son++
//     total += son
// }
// console.log(total)




// let age = 18
// let name = 'Ali' 
// console.log(age)
// console.log(name)
// if( age >= 18 &&  name) {
//     console.log('Hush kelibsiz, Ali!')
// } else {
//     console.log('kirish mumkin mas')
// }


// let son = 10
//  if(son % 2 == 0 && son % 5 == 0) {
//     console.log('Bolinadi')
//  } else {
//     console.log('Bolinmaydi')
//  }













//  let a = 10 
//  let b = 11

//  if (a > 0 && b > 0) {
//     console.log('Ikkalasi musbat')
//  } else {
//     console.log('Musbat emas')
//  }


//  function check(son) {
//     if (son % 2 == 0) {
//         console.log('Juft')
//     } else {
//         console.log('Toq')
//     }
//  }
//  check(10)



// function kichkinason(a, b) {
//     if (a < b) {
//         console.log(a)
//     } else {
//         console.log(b)
//     }
// }


// for (let i = 1; i <=100; i++){
//     if (i % 2 ==0 ) {
//         console.log(i)
//     }
// }

// let sonlar = [1, 2, 3, 4, 5]

// let javob = sonlar.reduce((acc, horgison) => {
//     return acc + horgison
// })
// console.log(javob)



// let yoshlar = [10,25,30,40,50,60]

// let kattaYosh = yoshlar.filter(yosh => {
//     return yosh >=30 
// })
// console.log(kattaYosh)

// let yangiMassiv = yoshlar.map(kofe => {
//     return kofe * kofe 
// })
// console.log(yangiMassiv)




// let doc = document.querySelector('h1')
// console.log(doc)

// let hello =document.getElementById('hello')
// console.log(hello.textContent)

// function changeText() {
//     hello.textContent ='Nma gap Qorovoy'
//     hello.style.color ='blue'
//     hello.style.backgroundColor ='pink'
//     hello.style.width ='100px'
//     hello.style.margin ='100px'
//     hello.style.padding ='50px'
//     hello.style.border = '2px solid black'
//     hello.style.borderRadius = '50px'
// }

// let name =document.getElementById('name')
// let nameValue = prompt('Enter your name?')

// name.textContent = nameValue

// let age =document.getElementById('age')
// let ageValue = prompt('Enter your age')

// age.textContent = ageValue

// let email =document.getElementById('email')
// let emailValue = prompt('ENter your email')

// email.textContent = emailValue

// let address =document.getElementById('address')
// let addressValue = prompt('Enter your address')

// address.textContent = addressValue



// const btn = document.getElementById('btn')

// const body = document.querySelector('body')

// btn.addEventListener('click', () => {
//     body.style.backgroundColor= 'blue'
//     console.log('hgfdfghjk')
// })

// const changeBox = document.getElementById('changeBox')
// const box = document.getElementById('box')

// changeBox.addEventListener('click', () => {
//     box.style.backgroundColor = 'pink'
//     box.style.borderRadius = '50%'
// }) 

// const darkMode = document.getElementById('darkMode')
// const lightMode = document.getElementById('lightMode')

// lightMode.addEventListener('click', () => {
//     body.style.backgroundColor = 'white'
// })

// darkMode.addEventListener('click', () => {
//     body.style.backgroundColor = 'black'
// })


// const box = document.getElementById('box')
// const changeBox = document.getElementById('changeBox')

// const myInput = document.getElementById('myInput')

// myInput.addEventListener('keypress', (e) => {
//     console.log(`Siz ${e.key} tugmasi bosdingiz`)
// })

// const box  = document.getElementById('box')

// let x = 135
// let y = 135
// const step = 10

// document.addEventListener('keydown', (e) => {
//     if(e.key === 'ArrowUp') {
//     y -= step
//     }

//     if(e.key === 'ArrowDown') {
//     y += step
//     }

//     if(e.key === 'ArrowLeft') {
//     x -= step
//     }
    
//     if(e.key === 'ArrowRight') {
//     x += step
//     }

//     draw()
// })

// function draw (){
//     const pixel = document.createElement('div')
//     pixel.classList.add('pixel')

//     pixel.style.top = y + 'px'
//     pixel.style.left = x + 'px'

//     box.appendChild(pixel)
// }

// const toggleMode = document.getElementById('toggleMode')
// toggleMode.addEventListener('click', () => {
//     document.body.classList.toggle('dark-mode')


//     if (document.body.classList.contains('dark-mode')) {
//         toggleMode.textContent = '☀️'
//     } else {
//         toggleMode.textContent = '🌙'
//     }
// })


// const burger = document.getElementById("burger");
// const menu = document.getElementById("menu");

// burger.addEventListener("click", () => {
//     burger.classList.toggle("active")
//     menu.classList.toggle("active")
// })









// const myForm = document.getElementById('myForm')
// const chotkiName = document.getElementById('chotkiName')
// const result = document.getElementById('result')

// const nameError = document.getElementById('nameError')

// myForm.addEventListener('submit', (e) =>{
//     e.preventDefault()
//     let name = chotkiName.value
//     result.textContent = 'Sizning ismingiz:' + name

//     nameError.inner = ''

//     if(name ==='') {
//         nameError.innerHTML = 'Ism yozish shart!'
//     }
// })


// const formOpenBtn = document.querySelector("#form-open"),
//     home = document.querySelector(".home"),
//     formContainer = document.querySelector(".form_container"),
//     formCloseBtn = document.querySelector(".form_close"),
//     signupBtn = document.querySelector("#signup"),
//     loginBtn = document.querySelector("#login"),
//     pwShowHide = document.querySelectorAll(".pw_hide");


// formOpenBtn.addEventListener("click", () => home.classList.add("show"));

// formCloseBtn.addEventListener("click", () => home.classList.remove("show"));

// pwShowHide.forEach((icon) => {
//     icon.addEventListener("click", () => {
//         let getPwInput = icon.parentElement.querySelector("input");
//         if (getPwInput.type === "password") {
//             getPwInput.type = "text";
//             icon.classList.replace("uil-eye-slash", "uil-eye");
//         } else {
//             getPwInput.type = "password";
//             icon.classList.replace("uil-eye", "uil-eye-slash");
//         }
//     });
// });

// // Switch to Signup form
// signupBtn.addEventListener("click", (e) => {
//     e.preventDefault();
//     formContainer.classList.add("active");
// });

// // Switch back to Login form
// loginBtn.addEventListener("click", (e) => {
//     e.preventDefault();
//     formContainer.classList.remove("active");
// });





// document.getElementById('loginForm').addEventListener('submit', function(event) {
//     event.preventDefault();
    
//     let username = document.getElementById('username').value;
//     let password = document.getElementById('password').value;
//     let errorMessage = document.getElementById('errorMessage');

//     const correcrUsername = "aaa"
//     const correctPassword ='1234'

//     if (username === correcrUsername && password === correctPassword) {
//         window.location.href = "home.html";
//     } else {
//         errorMessage.innerText = "Login yoki parol notori"
//     }
// })


// async function getUsers () {
//     const res = await  fetch ('http://jsonplaceholder.typicode.com/users')
//     const data = await res.json()
//     console.log(data)

//     // data.map((user) => (
//     //     console.log(user.name,user. email, user.phone)
//     // ))
//     const users = document.getElementById('users')
//     data.forEach(user => {
//         const userData = document.createElement('p')
//         userData.textContent = user.name + " - " + user.email + " - " + user.phone
//         users.appendChild(userData)
//     })
// }
// getUsers()






var map = L.map('map').setView([41.34243074474773, 69.2417981140303], 13);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

var marker = L.marker([41.34243074474773, 69.2417981140303]).addTo(map);

var circle = L.circle([41.34243074474773, 69.2417981140303], {
    color: 'red',
    fillColor: '#f03',
    fillOpacity: 0.5,
    radius: 50000
}).addTo(map);

var polygon = L.polygon([
    [51.509, -0.08],
    [51.503, -0.06],
    [51.51, -0.047]
]).addTo(map);




var greenIcon = L.icon({
    iconUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS57sOUigv-Za6p0CLppQipiJ8cyw-uRcM_0A&s',

    iconSize:     [318, 195], // size of the icon
    iconAnchor:   [22, 94], // point of the icon which will correspond to marker's location
    shadowAnchor: [4, 62],  // the same for the shadow
    popupAnchor:  [-3, -76] // point from which the popup should open relative to the iconAnchor
});
L.marker([20.073690816228172, 104.29982169080668], {icon: greenIcon}).addTo(map);

var greenIcon = L.icon({
    iconUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS57sOUigv-Za6p0CLppQipiJ8cyw-uRcM_0A&s',

    iconSize:     [318, 195], // size of the icon
    iconAnchor:   [22, 94], // point of the icon which will correspond to marker's location
    shadowAnchor: [4, 62],  // the same for the shadow
    popupAnchor:  [-3, -76] // point from which the popup should open relative to the iconAnchor
});
L.marker([27.78576118655267, 101.42478531440611], {icon: greenIcon}).addTo(map);

var greenIcon = L.icon({
    iconUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJ5KczwD0eII5fyk5AdNgIckypKozIcTxhFw&s',

    iconSize:     [318, 195], // size of the icon
    iconAnchor:   [22, 94], // point of the icon which will correspond to marker's location
    shadowAnchor: [4, 62],  // the same for the shadow
    popupAnchor:  [-3, -76] // point from which the popup should open relative to the iconAnchor
});
L.marker([36.96333937664855, 80.72267990449564], {icon: greenIcon}).addTo(map);

var greenIcon = L.icon({
    iconUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8h1Qrb7D7Q2eni14O4EOX5EqmIM_qhEAbYA&s',

    iconSize:     [318, 195], // size of the icon
    iconAnchor:   [22, 94], // point of the icon which will correspond to marker's location
    shadowAnchor: [4, 62],  // the same for the shadow
    popupAnchor:  [-3, -76] // point from which the popup should open relative to the iconAnchor
});
L.marker([31.04388576658558, 36.60594163655547], {icon: greenIcon}).addTo(map);

var greenIcon = L.icon({
    iconUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREzuN53ea4SpVArPe79srCbRCwMvIMCM7gXQ&s',

    iconSize:     [318, 195], // size of the icon
    iconAnchor:   [22, 94], // point of the icon which will correspond to marker's location
    shadowAnchor: [4, 62],  // the same for the shadow
    popupAnchor:  [-3, -76] // point from which the popup should open relative to the iconAnchor
});
L.marker([27.195306432856878, 18.268797621950178], {icon: greenIcon}).addTo(map);

var greenIcon = L.icon({
    iconUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUiL6ibsuotmVjN69QE0-NtKIiRRQs4A5pJQ&s',

    iconSize:     [318, 195], // size of the icon
    iconAnchor:   [22, 94], // point of the icon which will correspond to marker's location
    shadowAnchor: [4, 62],  // the same for the shadow
    popupAnchor:  [-3, -76] // point from which the popup should open relative to the iconAnchor
});
L.marker([18.19819234939561, -92.17891138119037], {icon: greenIcon}).addTo(map);

var greenIcon = L.icon({
    iconUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEQun4y8y5lFqepX_Lw5UTdSfNqsFnnnNsqQ&s',

    iconSize:     [318, 195], // size of the icon
    iconAnchor:   [22, 94], // point of the icon which will correspond to marker's location
    shadowAnchor: [4, 62],  // the same for the shadow
    popupAnchor:  [-3, -76] // point from which the popup should open relative to the iconAnchor
});

L.marker([18.760967836890813, 110.06933559449878    ], {icon: greenIcon}).addTo(map);



var polygon = L.polygon([
    [20.073690816228172, 104.29982169080668],
    [27.78576118655267, 101.42478531440611],
    [36.96333937664855, 80.72267990449564],
    [31.04388576658558, 36.60594163655547],
    [27.195306432856878, 18.268797621950178],
    [18.19819234939561, -92.17891138119037],
    [18.760967836890813, 110.06933559449878]
]).addTo(map);