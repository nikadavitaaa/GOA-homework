const saveUser = () => {
    const name = document.getElementById("username").value;
    localStorage.setItem("user", name);
};

const loadUser = () => {
    const savedName = localStorage.getItem("user");
    document.getElementById("result").textContent = savedName;
};