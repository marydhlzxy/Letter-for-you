// ==========================
// CANVAS SETUP
// ==========================

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

function resizeCanvas(){

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


// ==========================
// FIREWORK ARRAYS
// ==========================

let fireworks = [];
let particles = [];


// ==========================
// FIREWORK CLASS
// ==========================

class Firework {


    constructor(x,y,targetX,targetY){


        this.x=x;
        this.y=y;

        this.targetX=targetX;
        this.targetY=targetY;


        this.speed=5;


        this.angle=Math.atan2(
            targetY-y,
            targetX-x
        );


        this.distance=Math.sqrt(
            (targetX-x)**2 +
            (targetY-y)**2
        );


        this.traveled=0;


        this.color=randomColor();


    }



    update(){


        let vx=Math.cos(this.angle)*this.speed;

        let vy=Math.sin(this.angle)*this.speed;


        this.x+=vx;
        this.y+=vy;


        this.traveled+=this.speed;



        if(this.traveled>=this.distance){

            explode(
                this.targetX,
                this.targetY,
                this.color
            );


            return true;

        }


        return false;

    }



    draw(){

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            3,
            0,
            Math.PI*2
        );


        ctx.fillStyle=this.color;

        ctx.fill();


    }



}



// ==========================
// PARTICLE CLASS
// ==========================


class Particle{


    constructor(x,y,color){


        this.x=x;
        this.y=y;


        this.color=color;


        this.speed=
        Math.random()*6+2;


        this.angle=
        Math.random()*Math.PI*2;


        this.alpha=1;


        this.size=
        Math.random()*3+1;


    }



    update(){


        this.x+=Math.cos(this.angle)
        *this.speed;


        this.y+=Math.sin(this.angle)
        *this.speed;


        this.speed*=0.96;


        this.alpha-=0.015;


    }



    draw(){


        ctx.save();


        ctx.globalAlpha=this.alpha;


        ctx.beginPath();


        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI*2
        );


        ctx.fillStyle=this.color;


        ctx.fill();


        ctx.restore();


    }


}



// ==========================
// COLORS
// ==========================

function randomColor(){

    let colors=[

        "#9b7cff",
        "#6c63ff",
        "#00d9ff",
        "#ffffff",
        "#ff8cff"

    ];


    return colors[
        Math.floor(
            Math.random()*colors.length
        )
    ];

}



// ==========================
// CREATE EXPLOSION
// ==========================

function explode(x,y,color){


    for(let i=0;i<100;i++){


        particles.push(

            new Particle(
                x,
                y,
                color
            )

        );


    }


}



// ==========================
// HEART FIREWORK
// ==========================

function heartFirework(x,y){


    let color="#ff5fa2";


    for(let i=0;i<80;i++){


        let t=
        Math.PI*2*i/80;


        let hx=
        16*Math.pow(Math.sin(t),3);


        let hy=
        -(13*Math.cos(t)
        -5*Math.cos(2*t)
        -2*Math.cos(3*t)
        -Math.cos(4*t));



        particles.push({

            x:x,

            y:y,

            color:color,

            alpha:1,

            size:3,


            update(){

                this.x+=hx*0.08;
                this.y+=hy*0.08;

                this.alpha-=0.015;

            },


            draw(){

                ctx.save();

                ctx.globalAlpha=this.alpha;

                ctx.fillStyle=this.color;

                ctx.beginPath();

                ctx.arc(
                    this.x,
                    this.y,
                    this.size,
                    0,
                    Math.PI*2
                );

                ctx.fill();

                ctx.restore();


            }


        });


    }


}



// ==========================
// CLICK FIREWORK
// ==========================

canvas.addEventListener(
"click",
(e)=>{


    fireworks.push(

        new Firework(

            canvas.width/2,

            canvas.height,

            e.clientX,

            e.clientY

        )

    );


});



// ==========================
// AUTOMATIC FIREWORKS
// ==========================

setInterval(()=>{


    let x=
    Math.random()*canvas.width;


    let y=
    Math.random()*
    canvas.height/2;


    fireworks.push(

        new Firework(

            canvas.width/2,

            canvas.height,

            x,

            y

        )

    );


},1200);



// Heart every 8 seconds

setInterval(()=>{


    heartFirework(

        Math.random()*canvas.width,

        Math.random()*300+100

    );


},8000);




// ==========================
// ANIMATION LOOP
// ==========================

function animate(){


    ctx.fillStyle=
    "rgba(7,3,18,0.25)";


    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );



    fireworks.forEach(
        (fw,index)=>{


        if(fw.update()){

            fireworks.splice(index,1);

        }


        else{

            fw.draw();

        }


    });



    particles.forEach(
        (p,index)=>{


        p.update();

        p.draw();



        if(p.alpha<=0){

            particles.splice(index,1);

        }


    });



    requestAnimationFrame(animate);


}


animate();




// ==========================
// OPEN LETTER
// ==========================

function openLetter(){


    document
    .querySelector(".message")
    .classList
    .add("show");



   playMusic();

}

// ==========================
// CLOSE LETTER
// ==========================

function closeLetter(){

    document
    .querySelector(".message")
    .classList
    .remove("show");

}

// ==========================
// NEW YEAR COUNTDOWN
// ==========================


function updateCountdown(){


    let newYear = new Date(
        "January 1, 2027 00:00:00"
    ).getTime();


    let now = new Date().getTime();


    let distance = newYear - now;



    let days =
    Math.floor(
        distance /
        (1000*60*60*24)
    );


    let hours =
    Math.floor(
        (distance %
        (1000*60*60*24))
        /
        (1000*60*60)
    );


    let minutes =
    Math.floor(
        (distance %
        (1000*60*60))
        /
        (1000*60)
    );


    let seconds =
    Math.floor(
        (distance %
        (1000*60))
        /
        1000
    );



    document.getElementById("days").innerHTML =
    days.toString().padStart(2,"0");


    document.getElementById("hours").innerHTML =
    hours.toString().padStart(2,"0");


    document.getElementById("minutes").innerHTML =
    minutes.toString().padStart(2,"0");


    document.getElementById("seconds").innerHTML =
    seconds.toString().padStart(2,"0");



    if(distance <= 0){

        document.querySelector(".countdown")
        .innerHTML =
        "🎆 HAPPY NEW YEAR 2027 🎆";

    }


}


setInterval(updateCountdown,1000);

updateCountdown();

// ==========================
// YOUTUBE MUSIC PLAY
// ==========================

function playMusic(){

    let iframe =
    document.getElementById("youtubeMusic");


    iframe.contentWindow.postMessage(
        '{"event":"command","func":"playVideo","args":""}',
        '*'
    );

}

// ==========================
// PASSWORD SYSTEM
// ==========================


function checkPassword(){


    let password =
    document.getElementById("passwordInput").value;



    // CHANGE YOUR PASSWORD HERE

    let correctPassword =
    "2027";



    if(password === correctPassword){


        document
        .getElementById("passwordScreen")
        .style.display="none";


    }


    else{


        document
        .getElementById("errorMessage")
        .innerHTML =
        "❌ Wrong password, try again";


    }


}

// ==========================
// BOUQUET POPUP
// ==========================


function showBouquet(){


    document
    .getElementById("bouquetPopup")
    .classList
    .add("show");


}



function hideBouquet(){


    document
    .getElementById("bouquetPopup")
    .classList
    .remove("show");


}

function closeBouquet(){

    const bouquet =
    document.getElementById("bouquetPopup");

    bouquet.classList.remove("show");

}

// ==========================
// SHOOTING STAR
// ==========================

const shootingStar =
document.getElementById("shooting-star");

function launchShootingStar(){

    const startX =
    Math.random() * (window.innerWidth * 0.6);

    const startY =
    Math.random() * 200;

    shootingStar.style.transition = "none";

    shootingStar.style.left = startX + "px";
    shootingStar.style.top = startY + "px";

    shootingStar.style.opacity = "1";

    shootingStar.style.transform =
    "translate(0,0) rotate(25deg)";

    requestAnimationFrame(()=>{

        shootingStar.style.transition =
        "transform 3.5s linear, opacity 3.5s linear";

        shootingStar.style.transform =
        "translate(1000px,300px) rotate(25deg)";

        shootingStar.style.opacity = "0";

    });

}


shootingStar.addEventListener("click", () => {

    heartFirework(
        shootingStar.offsetLeft,
        shootingStar.offsetTop
    );

    const wish = document.getElementById("wishMessage");

    wish.classList.add("show");

    setTimeout(() => {
        wish.classList.remove("show");
    }, 3000);

    // Launch a shooting star every 15 seconds
setInterval(() => {

    const hint = document.getElementById("starHint");

    if(hint){

        hint.classList.add("show");

        setTimeout(() => {
            hint.classList.remove("show");
        }, 4000);

    }

    setTimeout(() => {

        launchShootingStar();

    }, 2000);

}, 15000);

});