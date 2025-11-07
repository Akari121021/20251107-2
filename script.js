const card = document.getElementById("card");
const toggle = document.getElementById("toggle");

toggle.addEventListener("click", () => {
    card.classList.toggle("show");
});

card.addEventListener("animationend", () => {
    console.log("アニメーション完了！");
});