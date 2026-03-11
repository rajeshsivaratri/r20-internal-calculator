/* VALIDATION */

function validateAAT(input){

let value = Number(input.value);

if(input.value==="") return;

if(value>10){
document.getElementById("result").innerText="AAT marks should not exceed 10!";
input.value="";
}

if(value<0){
document.getElementById("result").innerText="AAT marks cannot be negative!";
input.value="";
}

}

function validateMID(input){

let value = Number(input.value);

if(input.value==="") return;

if(value>35){
document.getElementById("result").innerText="Mid marks should not exceed 35!";
input.value="";
}

if(value<0){
document.getElementById("result").innerText="Mid marks cannot be negative!";
input.value="";
}

}


/* CALCULATION */

function calculateMarks(){

let aat1 = Number(document.getElementById("aat1").value)||0;
let aat2 = Number(document.getElementById("aat2").value)||0;
let mid1 = Number(document.getElementById("mid1").value)||0;
let mid2 = Number(document.getElementById("mid2").value)||0;


/* AAT HALF */
let aatTotal = (aat1/2)+(aat2/2);


/* MID CALCULATION */
let bestMid = Math.max(mid1,mid2);
let worstMid = Math.min(mid1,mid2);

let midRaw = (bestMid*0.75)+(worstMid*0.25);

let midFinal = (midRaw/35)*20;

let finalMarks = aatTotal + midFinal;

document.getElementById("result").innerText =
"Final Internal Marks : "+ finalMarks.toFixed(2);


/* COMMENT SYSTEM */

let aatCount=0;
let midCount=0;

if(aat1>0) aatCount++;
if(aat2>0) aatCount++;
if(mid1>0) midCount++;
if(mid2>0) midCount++;

let comment="";


if(aatCount===0 && midCount===0){

comment="Marks enter cheyyakunda result ela vastundi ra 😅";

}

else if(aatCount===1 && midCount===1){

if(finalMarks<5){
comment="mava idi internal aa leka trailer aa 😭";
}

else if(finalMarks<10){
comment="Minimum efforts lev mava 😬";
}

else if(finalMarks<15){
comment="Border lo unnav mava… tension maintain cheyyi 😅";
}

else if(finalMarks<20){
comment="Risk teesukoni pass ayipoyav 😎 lucky fellow!";
}

else{
comment="Single mid lo mass performance 🔥 ecccav ewww!";
}

}

else if(aatCount===2 && midCount===2){

if(finalMarks<10){
comment="Full rasina kuda ila vachinda? strategy change cheyyi 😅";
}

else if(finalMarks<13){
comment="Mava nee fate lecturers chetilo undi 😭";
}

else if(finalMarks<15){
comment="Pass ki inch distance lo unnav 🎬 suspense!";
}

else if(finalMarks<20){
comment="Safe zone lo unnav 😎 internal secure!";
}

else{
comment="Consistency king 🔥 lecturers impress ayyaru!";
}

}

else{

if(finalMarks<10){
comment="Konchem serious ga teesuko mava 😬";
}

else if(finalMarks<15){
comment="Pass ki daggara lo unnav… push cheyyi!";
}

else{
comment="Good performance 👍 maintain consistency!";
}

}

document.getElementById("comment").innerText=comment;

}