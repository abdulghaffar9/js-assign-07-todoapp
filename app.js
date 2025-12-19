
//Todo App



//selecting the html elements
let input = document.querySelector("#input");
let addTodobtn = document.querySelector("#addTodo");
let ol = document.querySelector("ol");
console.log(ol)



//assign an empty array to store todo data
let todoArr = [];


//create a function to render the data to the html
function renderTodo(){
    ol.innerHTML = "";
    for(let i = 0; i < todoArr.length; i++){
        ol.innerHTML += `<li>${todoArr[i]}</li>
        <button onclick="deleteTodo(${i})">Delete</button>
        <button onclick="editTodo(${i})">Edit</button>`
        input.value = "";
    console.log(todoArr);
    }
}

//create a funcion to addd the tasks to the empty array
function addTodo(){
    if(input.value === ""){
        alert("please enter a valid item");
        return
    }

todoArr.push(input.value);
renderTodo();

}

//create a function to delete a task from a specific index
function deleteTodo(index){
    console.log("deleted", index);
    todoArr.splice(index,1);
    // ol.innerHTML = "";
   renderTodo();

}

//create a function to edit or update a specific task 
function editTodo(index){
    console.log("edited", index)
    updateVal = prompt("enter your updated todo")
    if(updateVal === ""){
        alert("please enter a valid item");
        return
    }
    todoArr[index] = updateVal;
    renderTodo();
}