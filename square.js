let s1 = document.getElementById("sq1");

s1.addEventListener("mouseenter",function(){
        let r = Math.floor(Math.random()*100)
    s1.innerHTML=`<h1> ${r} </h1>`
    // s1.style.background= "red";
})
s1.addEventListener("mouseleave",function(){
    s1.innerHTML="<h1> 1 </h1>"
    // s1.style.background= "antiquewhite";

})

let s2 = document.getElementById("sq2");
let clr = "green"
s2.addEventListener("mouseenter",function(){
       
    if(clr == "green"){
        s2.style.backgroundColor= "green";
        clr = "red";
    }
    else if (clr=="red"){
        s2.style.backgroundColor= "red";
        clr = "blue"; 
    }
    else {
        s2.style.backgroundColor= "blue";
        clr = "green"; 
    }
})
s2.addEventListener("mouseleave",function(){
    // s1.innerHTML="<h1> 1 </h1>"
    s2.style.background= "antiquewhite";

})
// (r,g,b) is the general format to any color we choose and the values range from 0 to 255.
let s3 = document.getElementById("sq3");

s3.addEventListener("mouseenter",function(){
    let a = Math.floor(Math.random()*255);
    let b = Math.floor(Math.random()*255);
    let c = Math.floor(Math.random()*255);
    s3.style.backgroundColor = `rgb(${a}, ${b}, ${c})`;
})
    
s3.addEventListener("mouseleave",function(){
    
    s3.style.background= "antiquewhite";

})

let s4 = document.getElementById("sq4");

s4.addEventListener("click",function(){
    // square 3
    let a = Math.floor(Math.random()*255);
    let b = Math.floor(Math.random()*255);
    let c = Math.floor(Math.random()*255);
    s3.style.backgroundColor = `rgb(${a}, ${b}, ${c})`;
 // square 2
    let d = Math.floor(Math.random()*255);
    let e = Math.floor(Math.random()*255);
    let f = Math.floor(Math.random()*255);
    s2.style.backgroundColor = `rgb(${d}, ${e}, ${f})`;
 // square 1
    let h = Math.floor(Math.random()*255);
    let i = Math.floor(Math.random()*255);
    let j = Math.floor(Math.random()*255);
    s1.style.backgroundColor = `rgb(${h}, ${i}, ${j})`;
})
    
s4.addEventListener("mouseleave",function(){
    
    s4.style.background= "antiquewhite";

})
