function addTask(){

var input=document.getElementById("taskInput");

var li=document.createElement("li");

li.textContent=input.value;

document.getElementById("taskList").appendChild(li);

input.value="";
}