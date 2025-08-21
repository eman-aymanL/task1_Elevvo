const toggleBtn= document.getElementById('toggleBtn')
const sideBar= document.getElementById('sideBar')
const lista =document.querySelectorAll('.lista')
toggleBtn.addEventListener('click',()=>{
    sideBar.classList.toggle('open')
})
lista.forEach(item=>{
    item.addEventListener('click',()=>{
       sideBar.classList.toggle('open')
        
    })
})