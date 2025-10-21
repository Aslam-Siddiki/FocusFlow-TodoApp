let btn = document.querySelector("button");
let inp = document.querySelector("#inp");
let ul = document.querySelector("#ul");
let body = document.querySelector("body");


btn.addEventListener("click", function(){
    const Task = inp.value.replace(/[^a-zA-Z]/g,"");

    if(Task != ""){

        let li = document.createElement("li");
        li.classList.add("li")

        let checkBox = document.createElement("input");
        checkBox.type = "checkbox";
        checkBox.classList.add("checkBox");

        let textTask = document.createElement("span");
        textTask.textContent = Task;
        textTask.classList.add("textTask");

        let mBtn = document.createElement("button");
        mBtn.innerText = "Mark as done";
        mBtn.classList.add("mBtn");
        

        let delBtn = document.createElement("button");
        delBtn.innerText = "Delete";
        delBtn.classList.add("delBtn")
        
        li.appendChild(checkBox)
        li.appendChild(textTask)
        li.appendChild(mBtn);
        li.appendChild(delBtn);

        ul.appendChild(li)

        let div = document.createElement("div");
        div.innerText = "Task Added Sucessfully ✅";
        div.classList.add("hidden");
        body.appendChild(div)

        setTimeout(function(){
            div.classList.remove("hidden");
            div.classList.add("success");
        }, 1000);

        setTimeout(function(){
            div.classList.remove("success");
            div.innerText = "";
        },2000)

        mBtn.addEventListener("click", function(){
            
            let doneDiv = document.createElement("div");
            doneDiv.innerText = "Congrats! Task completed ✅";
            doneDiv.classList.add("hidden")
            body.appendChild(doneDiv)

            checkBox.checked = !checkBox.checked;

            if(checkBox.checked){
                textTask.style.textDecoration = "line-through";
                setTimeout(function(){
                    doneDiv.classList.remove("hidden");
                    doneDiv.classList.add("doneDiv");
                },1000)

                setTimeout(function(){
                    doneDiv.classList.remove("doneDiv");
                    doneDiv.innerText = "";
                },2000)
            }
            else {
                textTask.style.textDecoration = "none";
                let remDiv = document.createElement("div");
                remDiv.innerText = "Remainder⏰! Task not completed";
                remDiv.classList.add("hidden");
                body.appendChild(remDiv);

                setTimeout(function(){
                    remDiv.classList.remove("hidden");
                    remDiv.classList.add("remDiv");
                },1000);

                setTimeout(function(){
                    remDiv.classList.remove("remDiv");
                    remDiv.innerText = "";
                },3000);
            }

        });

        delBtn.addEventListener("click", function(){
            ul.removeChild(li);
        
            let delDiv = document.createElement("div");
            delDiv.innerText = "Task deleted! 🗑️ ";
            delDiv.classList.add("hidden");
            body.appendChild(delDiv);

            setTimeout(function(){
                delDiv.classList.remove("hidden");
                delDiv.classList.add("delDiv");
            },1000)

            setTimeout(function(){
                delDiv.classList.add("hidden")
                delDiv.innerText = "";
            },2000)

        });

    }
    else {
        return;
    }
    inp.value=""
});

