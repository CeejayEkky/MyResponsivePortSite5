
let words = document.querySelectorAll(".word");
words.forEach((word) => {
    let letters = word.textContent.split("");
    word.textContent="";
    letters.forEach((letter) => {
        let span = document.createElement("span");
        span.textContent = letter;
        span.className = "let";
        word.append(span);
    });
});

let curWordIndex = 0;
let maxWordIndex = words.length - 1;
words[curWordIndex].style.opacity = "1";

let cTxt = () => {
    let curWord = words[curWordIndex];
    let maxWord = curWordIndex === maxWordIndex ? words[0] : words[curWordIndex + 1];

    Array.from(curWord.children).forEach((letter,i) => {
        setTimeout(() => {
            letter.className = "let out";
        }, i * 80);
    });
    maxWord.style.opacity="1";
    Array.from(maxWord.children).forEach((letter,i) => {
        letter.className = "let hind"
        setTimeout(() => {
            letter.className = "let in";
        }, 340 + i * 80);
    });
    curWordIndex = curWordIndex === maxWordIndex ? 0 : curWordIndex + 1;
};

cTxt();
setInterval(cTxt, 3000);


window.onscroll = () => {

  const header = document.querySelector('.header');

  header.classList.toggle('sticky', window.scrollY > 40);

}


const rounds = document.querySelectorAll('.round');
rounds.forEach(elem => {
    var dots = elem.getAttribute("data-dots");
    var marked = elem.getAttribute("data-percent");
    var percent = Math.floor(dots*marked/100);
    var points = ""
    var rotate = 360 / dots;


    for (let i = 0; i < dots; i++) {
        points += `<div class="points" style="--i:${i}; --rot:${rotate}deg"></div>`
    }

    elem.innerHTML = points;

    const pointsMarked = elem.querySelectorAll('.points');
    for(let i = 0; i<percent; i++){
        pointsMarked[i].classList.add('marked');
    }

})


var mixer = mixitup(".port-box");


let menLi = document.querySelectorAll('header ul li a');
let section = document.querySelectorAll('section');


function activeMenu(){
    let len = section.length;
    while(--len && window.scrollY + 97 < section[len].offsetTop){}
    menLi.forEach(sec => sec.classList.remove('active'));
    menLi[len].classList.add('active')
}

activeMenu();
window.addEventListener('scroll', activeMenu);


let mIcon = document.querySelector("#m-icon");
let nList = document.querySelector(".n-list")

mIcon.onclick = () => {
    mIcon.classList.toggle('bx-x');
    nList.classList.toggle('sharp');
}

window.onscroll = () => {
  mIcon.classList.remove('bx-x');
  nList.classList.remove('sharp');
}



const observer = new IntersectionObserver((entries)=> {
    entries.forEach((entry)=>{
        if(entry.isIntersecting){
            entry.target.classList.add("s-items");
        }else{
            entry.target.classList.remove("s-items");
        }
    });
});

const scrollScale = document.querySelectorAll(".scroll-scale");
scrollScale.forEach((el)=> observer.observe(el));

const scrollBottom = document.querySelectorAll(".scroll-bottom");
scrollBottom.forEach((el)=> observer.observe(el));

const scrollTop = document.querySelectorAll(".scroll-top");
scrollTop.forEach((el)=> observer.observe(el));