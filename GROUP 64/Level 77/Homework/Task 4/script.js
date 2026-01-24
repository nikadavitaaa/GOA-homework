const input = document.getElementById("searchInput");
const button = document.getElementById("searchBtn");
const listItems = document.getElementById("itemList").getElementsByTagName("li");

button.addEventListener("click", function () {
    const searchText = input.value.toLowerCase();

    for (let i = 0; i < listItems.length; i++) {
        const itemText = listItems[i].textContent.toLowerCase();

        if (itemText.includes(searchText)) {
            listItems[i].style.display = "list-item";
        } else {
            listItems[i].style.display = "none";
        }
    }
});