document.addEventListener("DOMContentLoaded", () => {
    let mobile_menu = document.querySelector(".fa-bars");
    let menu = document.querySelector(".menu");
    
    
    mobile_menu.addEventListener("click", () => {
       menu.classList.toggle("active")
    });


    window.addEventListener("resize", () => {
       menu.classList.remove("active")  
    })

    // document.addEventListener("click", () => {
    //     menu.style.display = "none"
        
    // })
});