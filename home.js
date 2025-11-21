var home=document.getElementById("Home");
var Tasks=document.getElementById("Tasks");
var setting=document.getElementById("Settings");
var homeSection=document.getElementById("home-section");
var taskSection=document.getElementById("tasks-section");
var settingSection=document.getElementById("settings-section");
var getStarted=document.getElementById("press");
var addTaskBtn = document.getElementById("addTaskBtn");
var taskInput = document.getElementById("taskInput");
var taskList = document.getElementById("taskList");

var taskId = 1;

function hideAll(){
    homeSection.style.display="none";
    taskSection.style.display="none";
    settingSection.style.display="none";
}




home.addEventListener("click",function(){
    hideAll();
    homeSection.style.display="block"
});
Tasks.addEventListener("click",function(){
    hideAll();
    taskSection.style.display="block"
});
setting.addEventListener("click",function(){
    hideAll();
    settingSection.style.display="block"
});
getStarted.addEventListener("click",function(){
    hideAll();
    taskSection.style.display="block";
});


addTaskBtn.addEventListener("click", function() {
    if (taskInput.value.trim() === "") return;
    var li = document.createElement("li");
    li.textContent = taskId + ". " + taskInput.value;
    li.classList.add("not-done");

    li.addEventListener("click", function() {
        li.classList.toggle("done");
        li.classList.toggle("not-done");
    });

    taskList.appendChild(li);

    
    taskId++;
    taskInput.value = "";
});

var nameInput = document.getElementById("nameInput");
var emailInput = document.getElementById("emailInput");
var saveSettings = document.getElementById("saveSettings");


var displayName = document.getElementById("displayName");
var displayEmail = document.getElementById("displayEmail");
var displayTasks = document.getElementById("displayTasks");

saveSettings.addEventListener("click", function() {

  
    displayName.textContent = "Name: " + nameInput.value;
    displayEmail.textContent = "Email: " + emailInput.value;

   
    var completed = document.querySelectorAll(".done").length;
    displayTasks.textContent = "Completed Tasks: " + completed;
});
