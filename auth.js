// ================= ADMIN SETTINGS =================
const ADMIN_USER = "admin";
let ADMIN_PASS = localStorage.getItem("ADMIN_PASS") || "Admin@123";

// ================= USER STORAGE =================
function getUsers(){
  return JSON.parse(localStorage.getItem("users") || "{}");
}
function saveUsers(u){
  localStorage.setItem("users", JSON.stringify(u));
}

// ================= ADMIN LOGIN =================
function adminLogin(){
  if(au.value === ADMIN_USER && ap.value === ADMIN_PASS){
    adminPanel.style.display = "block";
    document.getElementById("adminLoginBox").style.display="none";
    loadUserList();
    alert("Admin Login Successful");
  } else {
    alert("गलत Admin Login");
  }
}

// ================= CREATE USER =================
function createUser(){
  let u = nu.value.trim();
  let p = np.value.trim();

  if(!u || !p){ alert("सभी फ़ील्ड भरें"); return; }

  let users = getUsers();
  if(users[u]){ alert("User पहले से मौजूद है"); return; }

  users[u] = p;
  saveUsers(users);

  alert("User Created");
  nu.value=""; np.value="";
  loadUserList();
}

// ================= DELETE USER =================
function deleteUser(username){
  let users = getUsers();
  if(confirm(username + " को delete करें?")){
    delete users[username];
    saveUsers(users);
    loadUserList();
  }
}

// ================= SHOW USER LIST =================
function loadUserList(){
  let users = getUsers();
  let html = "";
  for(let u in users){
    html += `<li>${u} 
      <button onclick="deleteUser('${u}')">Delete</button>
    </li>`;
  }
  document.getElementById("userList").innerHTML = html || "<li>No Users</li>";
}

// ================= CHANGE ADMIN PASSWORD =================
function changeAdminPass(){
  let oldp = document.getElementById("oldAdminPass").value;
  let newp = document.getElementById("newAdminPass").value;

  if(oldp !== ADMIN_PASS){ alert("पुराना पासवर्ड गलत"); return; }
  if(newp.length < 4){ alert("नया पासवर्ड छोटा है"); return; }

  ADMIN_PASS = newp;
  localStorage.setItem("ADMIN_PASS", newp);
  alert("Admin Password Changed");
}

// ================= USER LOGIN =================
function userLogin(){
  let u = document.getElementById("u").value.trim();
  let p = document.getElementById("p").value.trim();
  let users = getUsers();

  if(users[u] && users[u] === p){
    localStorage.setItem("loginUser", u);
    window.location="dashboard.html";
  } else {
    alert("गलत Username या Password");
  }
}

// ================= FORGOT PASSWORD =================
function forgotPassword(){
  let u = prompt("अपना Username डालें");
  if(!u) return;

  let users = getUsers();
  if(users[u]){
    alert("Password: " + users[u]);
  } else {
    alert("User नहीं मिला");
  }
}
