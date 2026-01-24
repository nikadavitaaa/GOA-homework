const div = document.getElementById("parent")
const btn = document.getElementById("child")

div.addEventListener("click", function () {
    console.log("parent reacteda");
},
    true
);

btn.addEventListener("click", function () {
    console.log("child reacted");
},
    true
);