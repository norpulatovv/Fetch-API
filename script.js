let parent = document.getElementById("parent")
let darkMode = document.getElementById("darkmode")
let input = document.getElementById("input")

fetch("https://jsonplaceholder.typicode.com/users").then((response) => {
    return response.json();
})
.then((data) => {
   renderData(data)
    input.addEventListener("input", (e)=>{
        let newData = data.filter(item=>{
            return item.name.includes(e.target.value)
        })

    
        renderData(newData)
    })
})

darkMode.addEventListener("click", () => {
    document.body.classList.toggle("bodyDark")
})


function renderData(data){

    parent.innerHTML = ""
    data.map((item) => {
        let h1 = document.createElement("div")

        h1.classList.add("box")
        h1.innerHTML = `<b>${item.name}</b> ${item.id}
        <p>
        ${item.username} </br>
        ${item.address.street}
        </p>
        <p>${item.email}</p>
        <p>${item.phone}</p>`

        parent.appendChild(h1)
    })

}

