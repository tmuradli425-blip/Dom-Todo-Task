const container = document.createElement('div');
const title = document.createElement('h2');
title.textContent = "My Todo List";
const input = document.createElement('input');
input.placeholder = "Add new task...";
const addBtn = document.createElement('button');
addBtn.textContent = "Add";
const ul = document.createElement('ul');
document.body.append(title, input, addBtn, ul);
addBtn.onclick = function() {
const taskText = input.value.trim();
if (taskText === "") {
alert("Zəhmət olmasa bir şey yazin!");
return;}
const li = document.createElement('li');
const span = document.createElement('span');
span.textContent = taskText;
const doneBtn = document.createElement('button');
doneBtn.textContent = "Done";
doneBtn.onclick = function() {
span.style.textDecoration = "line-through";
span.style.color = "gray";};
const deleteBtn = document.createElement('button');
deleteBtn.textContent = "Delete";
deleteBtn.onclick = function() {li.remove(); };
li.append(span, doneBtn, deleteBtn);
ul.appendChild(li);
input.value = "";
};