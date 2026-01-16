let users = JSON.parse(localStorage.getItem("users")) || [];
function displayUsers() {
    let table = document.getElementById("tableBody");
    table.innerHTML = "";

    users.forEach((user, index) => {
        table.innerHTML += `
            <tr>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>
                    <button onclick="editUser(${index})">Edit</button>
                    <button onclick="deleteUser(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

document.getElementById("userForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let index = document.getElementById("index").value;

    if (index === "") {
        users.push({ name, email }); // CREATE
    } else {
        users[index] = { name, email }; // UPDATE
    }

    localStorage.setItem("users", JSON.stringify(users));
    this.reset();
    document.getElementById("index").value = "";
    displayUsers();
});

function editUser(index) {
    document.getElementById("name").value = users[index].name;
    document.getElementById("email").value = users[index].email;
    document.getElementById("index").value = index;
}

function deleteUser(index) {
    users.splice(index, 1); // DELETE
    localStorage.setItem("users", JSON.stringify(users));
    displayUsers();
}

displayUsers(); // READ