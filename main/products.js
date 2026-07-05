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

let toTop = document.querySelector(".to-top")
let menu = document.querySelector("#ggg")
let ul = document.querySelector(".iteem ul")
let color = document.querySelector(".iteem ul li")
let father = document.querySelector("section .father")
let cartIcone1 = document.querySelector('.item div:nth-last-of-type(1)')
let baba = document.querySelector('section  .father .cart .detailes button')
let closeIcone = document.querySelector('.item div:nth-last-of-type(1) .car i')
let done = document.querySelector('.item div:nth-last-of-type(1) .car .grandPapa')
let car = document.querySelector('.item div:nth-last-of-type(1) .car')
let CartBig = document.querySelector('.item div:nth-last-of-type(1) i')
let spam = document.querySelector('.item div:nth-last-of-type(1) span')
let toto = document.querySelector('.toto')

// Cart toggle events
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

function productviewer(){
    let insert = "";
    for(var i = 0; i < products.length; i++){
        insert += `
        <div class="cart">
            <div class="im">
                <img src=${products[i].img} alt="">
            </div>
            <div class="detailes">
                <b>${products[i].Name}</b>
                <p>$${products[i].price}</p>
                <button onclick="AddToCart(${i})" class="add-to-cart-btn">Add To Cart</button>
            </div>
        </div>
        `
    }
    father.innerHTML = insert;
}
productviewer()
let myArry = [];
let quantities = [];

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

function AddToCart(index) {
    const existingIndex = myArry.findIndex(item => item.id === products[index].id);
    
    if (existingIndex !== -1) {
        quantities[existingIndex]++;
    } else {
        myArry.push(products[index]);
        quantities.push(1);
    }
    
    localStorage.setItem('myArry', JSON.stringify(myArry));
    localStorage.setItem('quantities', JSON.stringify(quantities));
    
    car.classList.add('active');
    
    // Add visual feedback to clicked button
    const buttons = document.querySelectorAll('.add-to-cart-btn');
    if (buttons && buttons[index]) {
        const clickedButton = buttons[index];
        const originalText = clickedButton.innerHTML;
        clickedButton.innerHTML = "Added ✓";
        clickedButton.style.backgroundColor = "green";
        clickedButton.style.color = "white";
        
        setTimeout(() => {
            clickedButton.innerHTML = originalText;
            clickedButton.style.backgroundColor = "";
            clickedButton.style.color = "";
        }, 1000);
    }
    
    viewFun();
}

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
    localStorage.setItem('quantities', JSON.stringify(quantities));
    viewFun();
}

function dec(index) {
    if (quantities[index] > 1) {
        quantities[index]--;
        localStorage.setItem('quantities', JSON.stringify(quantities));
        viewFun();
    }
}

function deletee(index) {
    if (index >= 0 && index < myArry.length) {
        myArry.splice(index, 1);
        quantities.splice(index, 1);
        
        localStorage.setItem('myArry', JSON.stringify(myArry));
        localStorage.setItem('quantities', JSON.stringify(quantities));
        
        if (myArry.length === 0) {
            localStorage.removeItem('myArry');
            localStorage.removeItem('quantities');
            quantities = [];
        }
        
        viewFun();
    }
}

viewFun();






















































