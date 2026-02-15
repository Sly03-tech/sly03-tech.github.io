const typedText=document.getElementById("typed-text")

//btn hover
const workBtn=document.getElementById('work_btn');
const hero=document.querySelector('.hero')
const header=document.querySelector('header')
const footer =document.querySelector('footer')

const languages=["Python","JavaScript","C#","Dart","SQL"];
let languageIndex=0;
let charIndex=0;
let typingDelay=100;
let erasingDelay=50;
let newTextDelay=1500;//delay between words

function type(){
    if(charIndex < languages[languageIndex].length){
        typedText.textContent += languages[languageIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type,typingDelay);
    }else{
        setTimeout(erase,newTextDelay);
    }
}

function erase(){
    if(charIndex > 0){
        typedText.textContent=languages[languageIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase,erasingDelay)
    }else{
        languageIndex=(languageIndex + 1) % languages.length;
        setTimeout(type, typingDelay)
    }
}

//start the typing loop after a short delay
document.addEventListener("DOMContentLoaded",()=>{
    setTimeout(type, 1000)
});

//the btn animation
workBtn.addEventListener('mouseenter',()=>{
    //hero.style.filter = 'blur(5px)';
    header.style.filter = 'blur(3px)';
    footer.style.filter = 'blur(3px)'
});

workBtn.addEventListener('mouseleave',() =>{
    hero.style.filter='none';
    header.style.filter='none';
    footer.style.filter='none'
});

//page transition
window,addEventListener('DOMContentLoaded', ()=>{
    document.body.classList.add('fade-in');
});


document.querySelectorAll('a[href]').forEach(link =>{
    if (link.hostname !==window.location.hostname) return;

    link.addEventListener('click', function(e){
        const href=this.getAttribute('href');
        if (href.startWith('#')) return;

        e.preventDefault();
        document.body.classList.remove('fade-in');
        document.body.classList.add('fade');

        setTimeout(() =>{
            window.location.href= href
        }, 300)
    })
})