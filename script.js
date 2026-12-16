
var windowWidth;
window.addEventListener("load",()=>{
    windowWidth = window.innerWidth;
    
});
const imgBox=document.getElementById("imgBox");
const navlinks=document.getElementById("nav-links");
const linkList=document.getElementById("linkList");
const menuBtn=document.getElementById("menuBtn");
function setMenu(o){
    document.body.classList.toggle("menu-open",o);
    menuBtn.setAttribute("aria-expanded",o);
}
menuBtn.addEventListener("click",()=>setMenu(!document.body.classList.contains("menu-open")));
document.getElementById("menuShade").addEventListener("click",()=>setMenu(false));
document.addEventListener("keydown",e=>{ if(e.key==="Escape") setMenu(false); });

window.addEventListener("resize", () => {
    windowWidth = window.innerWidth;
    if(windowWidth>968){
        setMenu(false);
        imgBox.style.transform = "translateX(0)";
    }else{
        imgBox.style.transform = "translateX(-100px)";
    }
});

const typing=document.getElementById("typing");
const words=[
    "IOT Security & Networking",
    "System Developer",
    "Programmer",
    "Cyber Security Student"
];

let wordIndex=0;
let charIndex=0;
let deleting=false;

function typeEffect(){
    let currentWord=words[wordIndex];
    if(deleting){
        charIndex--;
    }
    else{
        charIndex++;
    }
    typing.textContent = currentWord.substring(0, charIndex);
    let speed = deleting ? 50 : 100;
    
    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1000;
    }
    else if (deleting && charIndex === 0) {
        deleting = false;

        wordIndex++;

        if (wordIndex >= words.length) {
            wordIndex = 0;
        }

        speed = 500;
    }

    setTimeout(typeEffect, speed);
}


typeEffect();

/* extra sections */
document.getElementById("aboutBtn").addEventListener("click",()=>{
    document.getElementById("AboutMe").scrollIntoView({behavior:"smooth"});
});
document.querySelectorAll("#nav-links a").forEach(a=>a.addEventListener("click",()=>{
    setMenu(false);
}));

// reveal on scroll (staggered inside a grid) and count-up numbers
function countUp(el){
    const end=+el.dataset.count, suf=el.dataset.suf||"", t0=performance.now();
    (function step(t){
        const k=Math.min((t-t0)/1400,1);
        el.textContent=Math.round(end*(1-Math.pow(1-k,3)))+suf;
        if(k<1) requestAnimationFrame(step);
    })(t0);
}
const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting) return;
    const el=e.target, sibs=[...el.parentElement.children].filter(c=>c.classList.contains("reveal"));
    el.style.transitionDelay=(sibs.indexOf(el)*0.12)+"s";
    el.classList.add("in");
    el.querySelectorAll("[data-count]").forEach(countUp);
    io.unobserve(el);
}),{threshold:0.2});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));

// cursor spotlight on glass cards
document.querySelectorAll(".glass").forEach(g=>g.addEventListener("mousemove",e=>{
    const r=g.getBoundingClientRect();
    g.style.setProperty("--mx",(e.clientX-r.left)+"px");
    g.style.setProperty("--my",(e.clientY-r.top)+"px");
}));

// highlight the nav link of the section in view
const links=[...document.querySelectorAll("#nav-links a")];
const spy=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting) links.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id));
}),{rootMargin:"-45% 0px -45% 0px"});
document.querySelectorAll("section.sec").forEach(s=>spy.observe(s));

// contact form: opens the visitor's mail app
document.getElementById("sendBtn").addEventListener("click",()=>{
    const n=document.getElementById("cName").value.trim();
    const m=document.getElementById("cMail").value.trim();
    const t=document.getElementById("cMsg").value.trim();
    if(!n||!m||!t){ alert("Please fill in your name, email and message."); return; }
    location.href="mailto:kalhara.nonis.0@gmail.com?subject="+encodeURIComponent("Portfolio message from "+n)+
        "&body="+encodeURIComponent(t+"\n\n"+m);
});

// 3D tilt on cards, and clear the stagger delay once revealed so hover stays snappy
document.querySelectorAll(".projectCard,.skillItem,.stats .glass").forEach(c=>{
    c.addEventListener("mousemove",e=>{
        const r=c.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
        c.style.transform=`perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-6px)`;
    });
    c.addEventListener("mouseleave",()=>{c.style.transform="";});
    setTimeout(()=>{c.style.transitionDelay="";},2500);
});


/*const downloadBtn = document.getElementById("cvDown");

downloadBtn.addEventListener("click", function () {

    const link = document.createElement("a");

    link.href = "asept/files/kalhara-nonis.pdf";
    link.download = "kalhara-nonis.pdf";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

});*/
