let students = [];

let isLoggedIn = false;

// ================= LOGIN =================

function openAdmin(){

document.getElementById("loginModal")
.style.display = "flex";

document.getElementById("loginTitle")
.innerText = "Admin Login";

}

function openCenter(){

document.getElementById("loginModal")
.style.display = "flex";

document.getElementById("loginTitle")
.innerText = "Center Login";

}

function closeModal(){

document.getElementById("loginModal")
.style.display = "none";

}

function loginUser(){

let user =
document.getElementById("username").value;

let pass =
document.getElementById("password").value;

if(user === "admin" && pass === "admin123"){

isLoggedIn = true;

alert("✅ Admin Login Successful");

closeModal();

}

else if(user === "center" && pass === "center123"){

isLoggedIn = true;

alert("✅ Center Login Successful");

closeModal();

}

else{

alert("❌ Invalid Username or Password");

}

}

// ================= DARK MODE =================

function toggleDarkMode(){

document.body.classList.toggle("darkMode");

}

// ================= REGISTER =================

document.getElementById("studentForm")
.addEventListener("submit", function(e){

e.preventDefault();

const formData = new FormData(this);

const photo = formData.get("photo");

const photoURL = URL.createObjectURL(photo);

let regID =
"EDU" + String(students.length + 1)
.padStart(3,"0");

const student = {

id: regID,

name: formData.get("name"),

father: formData.get("father"),

mother: formData.get("mother"),

qualification: formData.get("qualification"),

course: formData.get("course"),

mobile: formData.get("mobile"),

email: formData.get("email"),

company: formData.get("company"),

duration: formData.get("duration"),

address: formData.get("address"),

photo: photoURL,

status:"Completed",

date:new Date().toLocaleString()

};

students.push(student);

updateTable();

updateCards();

document.getElementById("successBox")
.innerHTML = `

<h2 style="color:green;">
✅ Registration Successful
</h2>

<h1 style="color:#0047AB;">
Registration ID: ${regID}
</h1>

`;

this.reset();

});

// ================= TABLE =================

function updateTable(){

let table =
document.getElementById("studentTable");

table.innerHTML = "";

students.forEach((s,index)=>{

table.innerHTML += `

<tr>

<td>${s.id}</td>

<td>${s.name}</td>

<td>${s.course}</td>

<td>${s.mobile}</td>

<td style="color:green;font-weight:bold;">

${s.status}

</td>

<td>

<button class="downloadBtn"
onclick="downloadCertificate(${index})">

Certificate

</button>

<button class="editBtn"
onclick="editStudent(${index})">

Edit

</button>

<button class="removeBtn"
onclick="removeStudent(${index})">

Remove

</button>

</td>

</tr>

`;

});

}

// ================= REMOVE =================

function removeStudent(index){

if(!isLoggedIn){

alert("❌ Admin Login Required");

return;

}

if(confirm("Remove Student ?")){

students.splice(index,1);

updateTable();

updateCards();

}

}

// ================= EDIT =================

function editStudent(index){

if(!isLoggedIn){

alert("❌ Admin Login Required");

return;

}

let s = students[index];

students[index].name =
prompt("Student Name", s.name);

students[index].course =
prompt("Course", s.course);

students[index].mobile =
prompt("Mobile", s.mobile);

students[index].company =
prompt("Company", s.company);

students[index].duration =
prompt("Duration", s.duration);

updateTable();

alert("✅ Student Updated");

}

// ================= SEARCH =================

function searchStudent(){

let id =
document.getElementById("searchID")
.value;

let result =
students.find(s => s.id === id);

if(result){

document.getElementById("searchResult")
.innerHTML = `

✅ ${result.name}
<br>
📘 ${result.course}
<br>
📱 ${result.mobile}

`;

}

else{

document.getElementById("searchResult")
.innerHTML =
"❌ Student Not Found";

}

}

// ================= VERIFY CERTIFICATE =================

function verifyCertificate(){

let id =
document.getElementById("verifyID")
.value;

let result =
students.find(s => s.id === id);

if(result){

document.getElementById("verifyResult")
.innerHTML = `

✅ Certificate Verified

<br><br>

👨 ${result.name}

<br>

📘 ${result.course}

`;

}

else{

document.getElementById("verifyResult")
.innerHTML =
"❌ Invalid Certificate ID";

}

}

// ================= CERTIFICATE =================

function downloadCertificate(index){

if(!isLoggedIn){

alert("❌ Please Login First");

return;

}

let s = students[index];

let win = window.open("");

win.document.write(`

<html>

<head>

<title>Certificate</title>

<style>

body{

font-family:Arial;
background:#f2f5ff;
padding:20px;

}

.certificate{

width:900px;
margin:auto;
background:white;
padding:30px;
border:10px solid #0047AB;
border-radius:20px;
text-align:center;

}

.title{

font-size:50px;
font-weight:bold;
color:#0047AB;

}

.sub{

font-size:30px;
margin-top:10px;
margin-bottom:20px;
font-weight:bold;

}

.photo{

width:150px;
height:150px;
object-fit:cover;
border-radius:15px;
border:4px solid #0047AB;
margin-bottom:20px;

}

.name{

font-size:40px;
font-weight:bold;
color:#0047AB;

}

.text{

font-size:24px;
line-height:40px;

}

.course{

font-size:30px;
font-weight:bold;
color:green;

}

.company{

font-size:28px;
font-weight:bold;
color:#ff6600;

}

.duration{

font-size:28px;
font-weight:bold;
color:red;

}

.reg{

font-size:24px;
font-weight:bold;
margin-top:20px;

}

.printBtn{

padding:15px 30px;
background:#0047AB;
color:white;
border:none;
border-radius:10px;
font-size:20px;
cursor:pointer;
margin-top:30px;

}

</style>

</head>

<body>

<div class="certificate">

<div class="title">

EduuCation Portal

</div>

<div class="sub">

Internship Completion Certificate

</div>

<img src="${s.photo}" class="photo">

<div class="name">

${s.name}

</div>

<div class="text">

This is to certify that

<b>${s.name}</b>

has successfully completed internship training in

<div class="course">

${s.course}

</div>

under

<div class="company">

${s.company}

</div>

company.

<br><br>

Internship Duration:

<div class="duration">

${s.duration}

</div>

<div class="reg">

Registration ID : ${s.id}

<br><br>

📅 ${s.date}

</div>

</div>

<button class="printBtn"

onclick="window.print()">

Download / Print Certificate

</button>

</body>

</html>

`);

}

// ================= DASHBOARD =================

function updateCards(){

let total = students.length;

document.getElementById("totalStudents")
.innerText = total;

document.getElementById("pendingCount")
.innerText = 0;

document.getElementById("completeCount")
.innerText = total;

}

// ================= AUTO TIME =================

setInterval(()=>{

let now = new Date();

document.title =
"EduuCation Portal | " +
now.toLocaleTimeString();

},1000);