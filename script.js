 
 
function calculate(){

let name = document.getElementById("name").value;
let sub1 = Number(document.getElementById("marks1").value);
let sub2 = Number(document.getElementById("marks2").value);
let sub3 = Number(document.getElementById("marks3").value);
let total = Number(document.getElementById("marks4").value);

let obtained;
let percentage
let result;
let grade;


document.getElementById("studentName").innerText = name;
console.log(name)

obtained = sub1 + sub2 + sub3;
document.getElementById("obtainedMarks").innerText = obtained;
console.log(obtained)

percentage = (obtained / total) * 100;
document.getElementById("totalMarks").innerText = total;
document.getElementById("percentage").innerText =
percentage.toFixed(2) + "%";
console.log(percentage);

if(percentage >= 35){
    result = "Pass";
}else{
   result = "Fail";
}
if(percentage >= 75){
   grade = "A";
}
else if(percentage >= 60){
   grade = "B";
}
else if(percentage >= 35){
   grade = "C";
}
else{
   grade = "Fail";
}

 document.getElementById("grade").innerText = grade;
 document.getElementById("result").innerText = result;
 console.log(grade);
 console.log(result);
 
}
 