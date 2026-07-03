const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(){

    taskList.innerHTML="";

    tasks.forEach((task,index)=>{

        const li=document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML=`
            <span onclick="toggleTask(${index})">${task.text}</span>

            <button onclick="removeTask(${index})">🗑️</button>
        `;

        taskList.appendChild(li);

    });

}

function addTask(){

    const text=taskInput.value.trim();

    if(text===""){
        alert("Digite uma tarefa.");
        return;
    }

    tasks.push({
        text:text,
        completed:false
    });

    saveTasks();

    renderTasks();

    taskInput.value="";

}

function toggleTask(index){

    tasks[index].completed=!tasks[index].completed;

    saveTasks();

    renderTasks();

}

function removeTask(index){

    tasks.splice(index,1);

    saveTasks();

    renderTasks();

}