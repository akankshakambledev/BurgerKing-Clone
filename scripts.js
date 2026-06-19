function openMessageForCart(){
    alert("No item in cart")
}
document.addEventListener("DOMContentLoaded", () => {

    const container = document.querySelector(".menu-container");
    const leftBtn = document.querySelector(".left-arrow");
    const rightBtn = document.querySelector(".right-arrow");

    leftBtn.addEventListener("click", () => {
        container.scrollBy({
            left: -300,
            behavior: "smooth"
        });
    });

    rightBtn.addEventListener("click", () => {
        container.scrollBy({
            left: 300,
            behavior: "smooth"
        });
    });

});