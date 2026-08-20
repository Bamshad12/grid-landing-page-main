const menuBtn = document.querySelector(".menu-btn")
const menuPanelBtn = document.querySelector(".menu-panel")
const navBarEl = document.querySelector(".nav-bar")



function clickHandler() {
  menuPanelBtn.classList.toggle("menu-panel--show")
  navBarEl.classList.toggle("nav-bar__menu-active")
  menuBtn.classList.toggle("menu-btn__active")
  if(menuBtn.className.includes("menu-btn__active")){
    menuBtn.innerHTML = `<img src="./assets/images/icon-close.svg" alt="close" />`
  }else {
    menuBtn.innerHTML = `<img src="./assets/images/icon-menu.svg" alt="menu" />`
  }
  
}

menuBtn.addEventListener("click", clickHandler)