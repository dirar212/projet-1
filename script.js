
const btn = document.getElementById("btn");
const title = document.querySelector(".title");
const original = title.textContent;
console.log(original);
btn.addEventListener("click", function () {
    if (title.textContent ===original){
        title.textContent = "hahowa khdam";
    }else{
        title.textContent =original
    }
});
