let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


function displayTasks(){

    let list = document.getElementById("taskList");

    list.innerHTML="";


    tasks.forEach((task,index)=>{


        let li=document.createElement("li");


        li.innerHTML = `
        <span onclick="completeTask(${index})"
        class="${task.done?'completed':''}">
        ${task.text}
        </span>

        <button onclick="deleteTask(${index})">
        Delete
        </button>
        `;


        list.appendChild(li);


    });


}



function addTask(){

    let input=document.getElementById("taskInput");


    if(input.value==""){
        alert("Enter task");
        return;
    }


    tasks.push({

        text:input.value,
        done:false

    });


    saveTasks();

    input.value="";


}



function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

}



function completeTask(index){

    tasks[index].done =
    !tasks[index].done;


    saveTasks();

}



function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );


    displayTasks();

}


function clearTasks(){
        tasks = [];
        localstorage.setitem("tasks",JSNO.stringify(tasks));
        displayTasks();
}



displayTasks();