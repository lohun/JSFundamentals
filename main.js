

// listen for a submit event on the form
// I am going to get the data typed into the text field
// I am going to add it to the webpage dynamically
// I am going to make an alert message inform on when everything is complete
// event listeners
window.addEventListener('DOMContentLoaded', loadAllFromLocalStorage);


let i = 0;
document.querySelector("#form").addEventListener('submit', addTask);



function loadAllFromLocalStorage() {
    let todos = localStorage.getItem('todos');
    if (todos) {
        todos = JSON.parse(todos);
        todos.forEach(function (task) {
            const tableBody = document.querySelector("#todo-table-body");

            const tr = document.createElement("tr");
            const number = document.createElement("td");
            number.innerText = i + 1;
            const taskTd = document.createElement("td");
            taskTd.innerText = task;
            const actionTd = document.createElement("td");

            const deleteButton = document.createElement("button");
            deleteButton.innerText = "Delete Task";
            deleteButton.classList.add("danger-btn");
            deleteButton.addEventListener('click', deleteTask);

            const addButton = document.createElement('button');
            addButton.innerText = "Mark Complete";
            addButton.classList.add('action-btn');
            addButton.classList.add('add-btn');
            addButton.addEventListener('click', markComplete);

            actionTd.appendChild(addButton);
            actionTd.appendChild(deleteButton);



            tr.appendChild(number);
            tr.appendChild(taskTd);
            tr.appendChild(actionTd);

            tableBody.appendChild(tr);
            i++;
        })

    }
}

function addToLocalStorage(value) {
    let todos = localStorage.getItem('todos');

    if (!todos) {
        todos = [];
    } else {
        todos = JSON.parse(todos);
    }
    todos.push(value);

    const todosJson = JSON.stringify(todos);
    localStorage.setItem('todos', todosJson);
}


function addTask(e) {
    e.preventDefault()
    const task = document.querySelector('#form-input');
    const tableBody = document.querySelector("#todo-table-body");

    const tr = document.createElement("tr");
    const number = document.createElement("td");
    number.innerText = i + 1;
    const taskTd = document.createElement("td");
    taskTd.innerText = task.value;
    const actionTd = document.createElement("td");

    const deleteButton = document.createElement("button");
    deleteButton.innerText = "Delete Task";
    deleteButton.classList.add("danger-btn");
    deleteButton.addEventListener('click', deleteTask);

    const addButton = document.createElement('button');
    addButton.innerText = "Mark Complete";
    addButton.classList.add('action-btn');
    addButton.classList.add('add-btn');
    addButton.addEventListener('click', markComplete);

    actionTd.appendChild(addButton);
    actionTd.appendChild(deleteButton);



    tr.appendChild(number);
    tr.appendChild(taskTd);
    tr.appendChild(actionTd);

    tableBody.appendChild(tr);
    alert("Task added");
    i++;

    addToLocalStorage(task.value);

}


function deleteTask(e) {
    const tr = e.target.parentElement.parentElement;
    tr.remove();
}

function markComplete(e) {
    const tr = e.target.parentElement.parentElement;
    tr.classList.toggle('complete');

    if (e.target.innerText == "Mark Complete") {
        e.target.innerText = "Unmark";
    } else {
        e.target.innerText = "Mark Complete";
    }
}

