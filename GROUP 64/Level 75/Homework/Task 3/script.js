const userForm = document.getElementById('userForm');
const tableBody = document.querySelector('#userTable tbody');

function createTableRow(data) {
    const tr = document.createElement('tr');

    // თითოეული field td-ში
    const tdName = document.createElement('td');
    tdName.textContent = data.fullName;
    tr.appendChild(tdName);

    const tdEmail = document.createElement('td');
    tdEmail.textContent = data.email;
    tr.appendChild(tdEmail);

    const tdPhone = document.createElement('td');
    tdPhone.textContent = data.phone;
    tr.appendChild(tdPhone);

    return tr;
}

function addRowToTable(tr) {
    tableBody.appendChild(tr);
}

userForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();

    const newRow = createTableRow({ fullName, email, phone });

    addRowToTable(newRow);

    userForm.reset();
});