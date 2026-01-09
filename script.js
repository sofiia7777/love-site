// Анімація блоків
const blocks = document.querySelectorAll('.animate');
function checkVisibility(){
    const trigger = window.innerHeight*0.85;
    blocks.forEach(block=>{
        const top = block.getBoundingClientRect().top;
        if(top<trigger){ block.classList.add('visible'); }
    });
}
window.addEventListener('scroll', checkVisibility);
window.addEventListener('load', checkVisibility);

// Плаваючі сердечки
function createHeart(){
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random()*100 + 'vw';
    heart.style.animationDuration = (2 + Math.random()*3) + 's';
    heart.style.width = heart.style.height = (10 + Math.random()*20) + 'px';
    document.querySelector('.hearts').appendChild(heart);

    setTimeout(()=> heart.remove(), 4000);
}
setInterval(createHeart, 300);
