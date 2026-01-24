let textarea = document.getElementById("msg");
let counter = document.getElementById("counter");

textarea.addEventListener("keydown", function() {

    setTimeout(function() {
        let length = textarea.value.length;
        counter.textContent = length + " / 200";
        if (length > 200) {
            counter.style.color = "red";
        } else {
            counter.style.color = "green";
        }
    }, 1);
});
