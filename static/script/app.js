const btnAdd = document.getElementById("btn_add");
const listBase = document.getElementById("list_base");
const searchInput = document.getElementById("search_input")
class ListManager {
    constructor() {
        this.task_list = [];
    }
    getTask() {}
    addTask() {
        const taskObj = {
            task: "",
            completed: false,
            Date: new Date().toISOString(),
        };
        this.task_list.push(taskObj);
        this.renderAddTask();
        console.table(this.task_list);
    }
    task(task) {
        const div = document.createElement("div");
        const p = document.createElement("p");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        p.textContent = task;
        div.classList.add("taskContainer")
        div.append(checkbox,p);
        listBase.append(div);
    }
    addTaskContainer(task, index) {
        const taskinput = document.createElement("input");
        const span = document.createElement("span");
        taskinput.type = "text";
        //taskinput.value = task;
        const btnCancel = document.createElement("button");
        const btnSave = document.createElement("button");
        btnCancel.textContent = "cancel";
        btnSave.textContent = "save";
        span.append(taskinput, btnSave, btnCancel);
        btnCancel.classList.add("cancel_btn");
        btnSave.classList.add("save_btn");

        taskinput.classList.add("input-fields")    
        listBase.append(span);

        btnSave.addEventListener("click",()=>{
            this.saveList(taskinput.value,index);
            taskinput.remove();
            btnCancel.remove();
            btnSave.remove();

        });
        btnCancel.addEventListener("click",()=>{
            taskinput.remove();
            btnCancel.remove();
            btnSave.remove();

        })
        taskinput.type = "text";

        taskinput.classList.add("text_input")
        span.append(taskinput, btnSave, btnCancel)
        listBase.append(span);
    }
    renderAddTask() {
        const index = this.task_list.length - 1
        const obj = this.task_list[index]
        this.addTaskContainer(obj.task, index);

    }
    renderTasks(task = this.task_list) {
        listBase.innerHTML = "";
        task.forEach((Data, index) => {
            this.task(Data.task);
        });
    }
    saveList(task, index){
        this.task_list[index].task = task;
        this.renderTasks();
    }
    searchTasks(query){
        const filtered = this.task_list.filter((t)=>t.task.toLowerCase().includes(query.toLowerCase()))
        this.renderTasks(filtered)
    }

    deleteTask() { }
    updateTask() { }
}


const taskManager = new ListManager();
searchInput.addEventListener("input",(e)=>{
   taskManager.searchTasks(e.target.value)
})
btnAdd.addEventListener("click", () => taskManager.addTask());


