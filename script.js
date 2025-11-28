const btnForeach = document.querySelector("#btn-foreach")
const btnMap = document.querySelector("#btn-map")
const btnReduce = document.querySelector("#btn-reduce")
const btnFilter = document.querySelector("#btn-filter")
const menu = document.querySelector("#menu")

function clique(itens) {
    menu.innerHTML = "";
    itens.forEach((item) => {
        menu.innerHTML += `
        <li>
    <img src="${item.src}" alt="${item.name}"> 
                <p>${item.name}</p>
                <p class="item-price"> R$ ${item.price}</p>
                </li>
    `
    })
}
btnForeach.addEventListener("click", () => {
    clique(menuOptions)
})
btnMap.addEventListener("click", () => {


    const desconto = menuOptions.map((item) => ({
        ...item,
        price: item.price * 0.9.toFixed(2)
    }))
    clique(desconto)
})
btnReduce.addEventListener("click",()=>{
const total = menuOptions.reduce((acc,item)=> acc+item.price,0)
menu.innerHTML = `<h2 style="color:red;text-align:center;">Total: R$ ${total.toFixed(2)}</h2>`
})

btnFilter.addEventListener("click",()=>{
const vegetarianos = menuOptions.filter((item)=>{
    return item.vegan
})

clique(vegetarianos)
})