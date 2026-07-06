// جعل القائمة يتغير لونها عند التمرير

const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        nav.style.background = "#000";
        nav.style.boxShadow = "0 5px 20px rgba(0,0,0,.3)";
    } else {
        nav.style.background = "rgba(0,0,0,.85)";
        nav.style.boxShadow = "none";
    }

});

// ظهور العناصر أثناء النزول

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll("section").forEach(section=>{

    observer.observe(section);

});

// زر الرجوع للأعلى

const topBtn = document.createElement("button");

topBtn.innerHTML="↑";

topBtn.id="topBtn";

document.body.appendChild(topBtn);

topBtn.style.cssText=`
position:fixed;
bottom:25px;
left:25px;
width:50px;
height:50px;
border:none;
border-radius:50%;
background:#000;
color:#fff;
font-size:22px;
cursor:pointer;
display:none;
z-index:999;
`;

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};