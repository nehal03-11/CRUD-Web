const api = "http://localhost:3000/students";

function loadStudents() {

fetch(api)
.then(res => res.json())
.then(data => {

const list = document.getElementById("studentList");
list.innerHTML = "";

data.forEach(student => {

const li = document.createElement("li");

li.innerHTML =
`${student.name} (${student.email})
<button onclick="deleteStudent(${student.id})">Delete</button>`;

list.appendChild(li);

});
});
}

function addStudent(){

const name = document.getElementById("name").value;
const email = document.getElementById("email").value;

fetch(api,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({name,email})
})
.then(()=>loadStudents());
}

function deleteStudent(id){

fetch(`${api}/${id}`,{
method:"DELETE"
})
.then(()=>loadStudents());
}

loadStudents();