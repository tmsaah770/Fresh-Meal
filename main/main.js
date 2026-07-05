// -------------------------------------- عرض التحمييل---------------------------


window.addEventListener('load', function(){
    const loader = document.getElementById('loading-overlay');
    if (loader) {
        loader.style.transition = 'opacity 0.5s ease, visibility 0.5s ease';
        setTimeout(function(){
            loader.style.opacity = '0';
            loader.style.visibility = 'hidden';
            setTimeout(function(){
                loader.style.display = 'none';
            }, 500);
        }, 800);
    }
});


// ------------------------------------------------ended--------------------------
$(document).ready(function(){
    $('.container').slick({
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        prevArrow: $('.prev'),
        nextArrow: $('.next'),
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1
                }
            },
            {
                breakpoint: 992,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    arrows: false,
                    centerMode: true,
                    prevArrow:false,
                    nextArrow:false,
                    // centerPadding: '40px'
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    arrows: false,
                    centerMode: true,
                    prevArrow:false,
                    nextArrow:false,
                    // centerPadding: '20px'
                }
            }
        ]
    });
  });
const toTop = document.querySelector(".to-top")
const menu = document.querySelector("#ggg")
const ul = document.querySelector(" .iteem ul")
const color = document.querySelector("  .iteem ul li")
const father = document.querySelector("section .father")
const cartIcone1 = document.querySelector('.item div:nth-last-of-type(1)')
const baba = document.querySelector('section  .father .cart .detailes button')
const closeIcone = document.querySelector('.item div:nth-last-of-type(1) .car i')
const done = document.querySelector('.item div:nth-last-of-type(1) .car .grandPapa')
const car = document.querySelector('.item div:nth-last-of-type(1) .car')
const CartBig = document.querySelector('.item div:nth-last-of-type(1) i')
const spam = document.querySelector('.item div:nth-last-of-type(1) span')
const toto = document.querySelector('.toto')




CartBig.addEventListener('click', function(){
    car.classList.add('active');
});

closeIcone.addEventListener('click', function(){
    car.classList.remove('active');
});

window.onscroll = function(){
        if(window.scrollY > 400 ){
            toTop.style.display = 'flex'
        }else{
            toTop.style.display = 'none'

        }
    
}
toTop.onclick= function(){
    window.scrollTo({
        top: 0 ,
        behavior:"smooth"
    })
}

menu.addEventListener('click',function(){
    this.classList.toggle('activ')
    ul.classList.toggle('close')
} )


// start products js

var products=[
    {
        id:1,
        img:"imags/coffee.jpg",
        Name:"Coffee Time",
        price:65,
    },
    {
        id:2,
        img:"imags/donut-transparent.png",
        Name:"Dounts",
        price:59,
    },
    {
        id:3,
        img:"imags/cupcake.png" ,
        Name:"cupcake",
        price:88,
    },
    {
        id:4,
        img:"imags/food-table.jpg",
        Name:"Dinner Time",
        price:70,
    },
    {
        id:5,
        img:"imags/test1.jpeg",
        Name:"Appetizers Time",
        price:29,
    },
    {
        id:6,
        img:"imags/icone.png",
        Name:"Fresh Vagies",
        price:60,
    },
    {
        id:7,
        img:"imags/rasberry.png",
        Name:"Rasberry",
        price:55,
    },
    {
        id:8,
        img:"imags/plate-1.png",
        Name:"Summer Salad",
        price:35,
    },
    {
        id:9,
        img:"imags/plate-2.png",
        Name:"Cottage Dish",
        price:10,
    },
    {
        id:10,
        img:"imags/plate-3.png",
        Name:"Greek Salad",
        price:20,
    },
    {
        id:11,
        img:"imags/yogurt.png",
        Name:"Yogurt",
        price:20,
    },
    {
        id:12,
        img:"imags/test3.gif",
        Name:"Fruit Time",
        price:20,
    },
    {
        id:13,
        img:"imags/plate-2.png",
        Name:"Russian Salad",
        price:15,
    },
    {
        id:14,
        img:"imags/plate-3.png",
        Name:"Cottage Pie",
        price:15,
    },
]

// function productviewer(){
//     let insert=""
//     for(var i=0 ;i<products.length;i++){
//         insert +=`
//         <div class="cart">
//             <div class="im">
//                 <img src=${products[i].img} alt="">
//             </div>
//             <div class="detailes">
//                 <b>${products[i].Name}</b>
//                 <p>$${products[i].price}</p>
//                 <button onclick="AddToCart(${i})">Add To Cart</button>
                
//             </div>
//         </div>
//         `
//     }
    
//     father.innerHTML=insert
// }



let myArry = [];
let quantities = [];

// تهيئة المصفوفات من التخزين المحلي
if(localStorage.getItem('myArry') == null){
    myArry = [];
    quantities = [];
    localStorage.setItem('myArry', JSON.stringify(myArry));
    localStorage.setItem('quantities', JSON.stringify(quantities));
} else {
    myArry = JSON.parse(localStorage.getItem('myArry'));
    quantities = JSON.parse(localStorage.getItem('quantities')) || Array(myArry.length).fill(1);
    if (quantities.length !== myArry.length) {
        quantities = Array(myArry.length).fill(1);
    }
}

function AddToCart(index){
    const existingProductIndex = myArry.findIndex(item => item.id === products[index].id);
    
    if (existingProductIndex !== -1) {
        quantities[existingProductIndex]++;
    } else {
        myArry.push(products[index]);
        quantities.push(1);
    }
    
    localStorage.setItem('myArry', JSON.stringify(myArry));
    localStorage.setItem('quantities', JSON.stringify(quantities));
    
    car.classList.add('active');
    
    // Add visual feedback to homepage slider cards
    const clickedButton = window.event ? window.event.currentTarget || window.event.target : null;
    if (clickedButton && clickedButton.closest('.AddToCart')) {
        const actualBtn = clickedButton.closest('.AddToCart');
        const span = actualBtn.querySelector('span');
        const originalText = span ? span.innerHTML : "Add-To-Cart";
        if (span) span.innerHTML = "Added ✓";
        actualBtn.style.backgroundColor = "green";
        actualBtn.style.color = "white";
        
        setTimeout(() => {
            if (span) span.innerHTML = originalText;
            actualBtn.style.backgroundColor = "";
            actualBtn.style.color = "";
        }, 1000);
    }
    
    viewFun();
}

viewFun()


function viewFun() {
    let total = 0;
    let van = "";
    
    myArry.map((value, index) => {
        if (!quantities[index]) quantities[index] = 1;
        const itemTotal = value.price * quantities[index];
        total += itemTotal;
        
        van += `
            <div id="papa">
                <div id="photo">
                    <img src="${value.img}" alt="">
                </div>   
                <div id="midd">
                    <p>${value.Name}</p>
                    <b>$${value.price}</b>
                    <div>
                        <p style="font-size:12px; margin-top:2px;">Total: $${itemTotal}</p>
                    </div>
                </div>           
                <div id="finnaliy">
                    <button onclick="inc(${index})">+</button>
                    <b class="red">${quantities[index]}</b>
                    <button onclick="dec(${index})">-</button>
                    <i onclick="deletee(${index})" id="zebala" class="fa-solid fa-trash"></i>
                </div>
            </div>                                       
        `;
    });

    if (myArry.length > 0) {
        done.innerHTML = van;
        spam.innerHTML = myArry.length;
        spam.style.borderColor = 'var(--main-color)';
        toto.innerHTML = '$' + total;
    } else {
        done.innerHTML = '<div style="padding: 20px; text-align: center; color: rgba(255,255,255,0.5);">The Cart Is Empty</div>';
        spam.innerHTML = '0';
        spam.style.borderColor = 'red';
        toto.innerHTML = '0$';
    }
}

function inc(index) {
    quantities[index]++;
    localStorage.setItem('quantities', JSON.stringify(quantities))
    viewFun();
}

function dec(index) {
    if (quantities[index] > 1) {
        quantities[index]--;
        localStorage.setItem('quantities', JSON.stringify(quantities))
        viewFun();
    }
}

viewFun( ) 








function deletee(index) {
    if (index >= 0 && index < myArry.length) {
        myArry.splice(index, 1);
        quantities.splice(index, 1);
        
        localStorage.setItem('quantities', JSON.stringify(quantities))
        localStorage.setItem('myArry', JSON.stringify(myArry));
        
        viewFun();
    } else {
        console.error("Invalid index: " + index);
    }
}

// Countdown Timer for Big Deals of the Week
function startCountdown() {
    // Target next Friday at 23:59:59
    let targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + ((5 - targetDate.getDay() + 7) % 7 || 7));
    targetDate.setHours(23, 59, 59, 0);

    function update() {
        const now = new Date().getTime();
        const distance = targetDate.getTime() - now;

        if (distance < 0) {
            targetDate.setDate(targetDate.getDate() + 7);
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        const daysEl = document.getElementById("days");
        const hoursEl = document.getElementById("hours");
        const minsEl = document.getElementById("minutes");
        const secsEl = document.getElementById("seconds");

        if (daysEl) daysEl.innerHTML = days < 10 ? "0" + days : days;
        if (hoursEl) hoursEl.innerHTML = hours < 10 ? "0" + hours : hours;
        if (minsEl) minsEl.innerHTML = minutes < 10 ? "0" + minutes : minutes;
        if (secsEl) secsEl.innerHTML = seconds < 10 ? "0" + seconds : seconds;
    }

    update();
    setInterval(update, 1000);
}

// Newsletter Subscription Validation
function initNewsletter() {
    const subscribeBtn = document.getElementById('subscribe-btn');
    const subscribeEmail = document.getElementById('subscribe-email');
    if (subscribeBtn && subscribeEmail) {
        subscribeBtn.addEventListener('click', function() {
            const email = subscribeEmail.value.trim();
            if (!email) {
                alert('Please enter your email address!');
                return;
            }
            const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!regex.test(email)) {
                alert('Please enter a valid email address!');
                return;
            }
            alert('Thank you for subscribing to our newsletter!');
            subscribeEmail.value = '';
        });
    }
}

// Initialize on Document Ready
$(document).ready(function() {
    startCountdown();
    initNewsletter();
});

