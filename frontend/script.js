// ===============================
// Backend API URL
// ===============================

const API_URL = "http://localhost:5000/api/users";


// ===============================
// Select HTML Elements
// ===============================

const addUserBtn = document.getElementById("addUserBtn");

const userModal = document.getElementById("userModal");

const userForm = document.getElementById("userForm");

const userTableBody = document.getElementById("userTableBody");

// Search Input
const searchUser = document.getElementById("searchUser");


// ===============================
// Add User Inputs
// ===============================

const nameInput = document.getElementById("name");

const emailInput = document.getElementById("email");

const phoneInput = document.getElementById("phone");

const addressInput = document.getElementById("address");

const cityInput = document.getElementById("city");

const genderInput = document.getElementById("gender");



// ===============================
// Update Elements
// ===============================

const updateUserBtn = document.getElementById("updateUserBtn");

const updateModal = document.getElementById("updateModal");

const updateForm = document.getElementById("updateForm");


const updateNameInput = document.getElementById("updateName");

const updateEmailInput = document.getElementById("updateEmail");

const updatePhoneInput = document.getElementById("updatePhone");

const updateAddressInput = document.getElementById("updateAddress");

const updateCityInput = document.getElementById("updateCity");

const updateGenderInput = document.getElementById("updateGender");

const deleteUserBtn = document.getElementById("deleteUserBtn");




// ===============================
// Selected Row
// ===============================

let selectedRow = null;



// ===============================
// Get All Users
// ===============================

async function getUsers(){
    try{
        const response = await fetch(API_URL);
        const users = await response.json();
        allUsers = users;
        displayUsers(users);
    }
    catch(error){
        console.log(error);
    }
}
// ===============================
// Display Users
// ===============================

function displayUsers(users){
    userTableBody.innerHTML = "";
    if(users.length === 0){
        userTableBody.innerHTML = `
            <tr>
                <td colspan="8" style="text-align:center;padding:20px;color:red;">
                    No User Found
                </td>
            </tr>
        `;
        totalUsers.innerText = "Total Users : 0";
        return;
    }
    totalUsers.innerText = "Total Users : " + users.length;
    users.forEach(function(user,index){
        const row = document.createElement("tr");
        row.setAttribute("data-id", user._id);
        row.innerHTML = `
        <td>${index + 1}</td>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.phone}</td>
        <td>${user.address}</td>
        <td>${user.city}</td>
        <td>${user.gender}</td>
        <td>
            <button class="updateBtn">
                Update
            </button>
            <button class="deleteBtn">
                Delete
            </button>
        </td>
        `;
        userTableBody.appendChild(row);
    });
    updateButtonFunction();
    deleteButtonFunction();
}

// ===============================
// Search User
// ===============================

searchUser.addEventListener("keyup", function(){
    const searchValue = searchUser.value.toLowerCase();
    const allRows = document.querySelectorAll("#userTableBody tr");
    allRows.forEach(function(row){
        const rowText = row.innerText.toLowerCase();
        if(rowText.includes(searchValue)){
            row.style.display = "";
        }
        else{
            row.style.display = "none";
        }
    });
});

// ===============================
// Total Users Counter
// ===============================
const totalUsers = document.getElementById("totalUsers");

// ===============================
// Store All Users
// ===============================

let allUsers = [];

// ===============================
// Page Load
// ===============================

getUsers();

// ===============================
// Open Add Popup
// ===============================

addUserBtn.addEventListener("click",function(){
    userModal.style.display = "block";
});
// ===============================
// Close Popup
// ===============================

window.addEventListener("click",function(event){
    if(event.target == userModal){
        userModal.style.display="none";
    }
    if(event.target == updateModal){
        updateModal.style.display="none";
    }
});
// ===============================
// Add User API
// ===============================

userForm.addEventListener("submit", async function(event){
    event.preventDefault();
    const userData = {
        name:nameInput.value,
        email:emailInput.value,
        phone:phoneInput.value,
        address:addressInput.value,
        city:cityInput.value,
        gender:genderInput.value
    };
    try{
        await fetch(API_URL,{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(userData)
        });
        userForm.reset();
        userModal.style.display="none";
        getUsers();
    }
    catch(error){
        console.log(error);
    }
});
// ===============================
// Select Row
// ===============================

userTableBody.addEventListener("click", function(event){
    const row = event.target.closest("tr");
    if(row){
        const allRows = document.querySelectorAll("#userTableBody tr");
        allRows.forEach(function(item){
            item.classList.remove("selectedRow");
        });
        row.classList.add("selectedRow");
        selectedRow = row;
    }
});
// ===============================
// Load Update Data
// ===============================

function loadUpdateData(){
    const data = selectedRow.children;
    updateNameInput.value=data[1].innerText;
    updateEmailInput.value=data[2].innerText;
    updatePhoneInput.value=data[3].innerText;
    updateAddressInput.value=data[4].innerText;
    updateCityInput.value=data[5].innerText;
    updateGenderInput.value=data[6].innerText;
}
// ===============================
// Top Update Button
// ===============================

updateUserBtn.addEventListener("click",function(){
    if(selectedRow){
        loadUpdateData();
        updateModal.style.display="block";
    }
    else{
        alert("Please select user first");
    }
});
// ===============================
// Action Update Button
// ===============================

function updateButtonFunction(){
    const buttons=document.querySelectorAll(".updateBtn");
    buttons.forEach(function(button){
        button.onclick=function(event){
            event.stopPropagation();
            selectedRow=this.closest("tr");
            loadUpdateData();
            updateModal.style.display="block";
        }
    });
}
// ===============================
// Update User API
// ===============================

updateForm.addEventListener("submit",async function(event){
    event.preventDefault();
    const id=selectedRow.getAttribute("data-id");
    const updatedData={
        name:updateNameInput.value,
        email:updateEmailInput.value,
        phone:updatePhoneInput.value,
        address:updateAddressInput.value,
        city:updateCityInput.value,
        gender:updateGenderInput.value
    };
    try{
        await fetch(`${API_URL}/${id}`,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(updatedData)
        });
        updateModal.style.display="none";
        getUsers();
    }
    catch(error){
        console.log(error);
    }
});
// ===============================
// Delete User Function
// ===============================

async function deleteUser(id){
    try{
        const response = await fetch(`${API_URL}/${id}`,{
            method:"DELETE"
        });
        const data = await response.json();
        console.log("Delete Response:",data);
        if(response.ok){
            selectedRow=null;
            getUsers();
        }
    }
    catch(error){
        console.log("Delete Error:",error);
    }
}

// ===============================
// Action Delete Button
// ===============================

function deleteButtonFunction(){
    const buttons=document.querySelectorAll(".deleteBtn");
    buttons.forEach(function(button){

        button.onclick=function(event){
            event.stopPropagation();
            const row=this.closest("tr");
            const id=row.getAttribute("data-id");
            const confirmDelete=confirm("Are you sure you want to delete this user?");
            if(confirmDelete){
                console.log("Action Delete ID:",id);
                deleteUser(id);
            }
        }
    });
}

// ===============================
// Top Delete Button
// ===============================

deleteUserBtn.addEventListener("click",function(){
    if(selectedRow){
        const id=selectedRow.getAttribute("data-id");
        const confirmDelete=confirm("Are you sure you want to delete this user?");
        if(confirmDelete){
            console.log("Top Delete ID:",id);
            deleteUser(id);
        }
    }
    else{
        alert("Please select user first");
    }
});

// ===============================
// Search User
// ===============================

searchUser.addEventListener("keyup", function(){
    const searchValue = searchUser.value.toLowerCase();
    const filteredUsers = allUsers.filter(function(user){
        return (
            user.name.toLowerCase().includes(searchValue) ||
            user.email.toLowerCase().includes(searchValue) ||
            user.phone.toLowerCase().includes(searchValue) ||
            user.address.toLowerCase().includes(searchValue) ||
            user.city.toLowerCase().includes(searchValue) ||
            user.gender.toLowerCase().includes(searchValue)
        );
    });
    displayUsers(filteredUsers);
});