const menu = document.querySelector ('#mobile-menu')
const menuLinks = document.querySelector ('.navbar__menu')

menu.addEventListener ('click', function () {
    menu.classList.toggle('is-active'); 
    menuLinks.classList.toggle('active'); 
})

/* Set the width of the sidebar to 250px and the left margin of the page content to 250px */
function openNav() {
    document.getElementById("mySidebar").style.width = "250px";
    document.getElementById("main").style.marginLeft = "250px";
  }
  
  /* Set the width of the sidebar to 0 and the left margin of the page content to 0 */
  function closeNav() {
    document.getElementById("mySidebar").style.width = "0";
    document.getElementById("main").style.marginLeft = "0";
  }