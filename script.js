const menuIcon = document.querySelector("header .menu i");
const menuModal = document.getElementById("menuModal");

menuIcon.addEventListener("click", () => {
  menuModal.setAttribute("aria-hidden", "false");
  showSection(null);
  document.body.style.overflow = "hidden";
});

menuModal.addEventListener("click", (e) => {
  if (e.target.dataset.closeModal !== undefined) {
    menuModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
});

function showSection(section) {
  const sections = ["register", "login", "forgot", "code", "reset"];
  sections.forEach(id => {
    const sec = document.getElementById(`${id}-section`);
    if (sec) sec.classList.remove("active");
  });
  if (section) {
    const sec = document.getElementById(`${section}-section`);
    if (sec) sec.classList.add("active");
  }
}

document.querySelectorAll("[data-show]").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    showSection(link.dataset.show);
  });
});

document.querySelectorAll(".toggle-password").forEach(icon => {
  icon.addEventListener("click", () => {
    const input = icon.previousElementSibling;
    if(input.type === "password") {
      input.type = "text";
      icon.classList.remove("fa-eye");
      icon.classList.add("fa-eye-slash");
    } else {
      input.type = "password";
      icon.classList.remove("fa-eye-slash");
      icon.classList.add("fa-eye");
    }
  });
});

function saveAccount(email, password) {
  let accounts = JSON.parse(localStorage.getItem("accounts") || "[]");
  accounts.push({email, password});
  localStorage.setItem("accounts", JSON.stringify(accounts));
}

function findAccount(email) {
  let accounts = JSON.parse(localStorage.getItem("accounts") || "[]");
  return accounts.find(acc => acc.email === email);
}

document.getElementById("register-btn").addEventListener("click", () => {
  const email = document.getElementById("reg-email").value.trim();
  const pass = document.getElementById("reg-password").value;
  const confirm = document.getElementById("reg-confirm").value;
  if(!email || !pass || !confirm){ alert("الرجاء ملء جميع الحقول"); return; }
  if(pass !== confirm){ alert("كلمة المرور وتأكيدها غير متطابقين"); return; }
  if(findAccount(email)){ alert("هذا البريد مستخدم بالفعل"); return; }
  saveAccount(email, pass);
  alert("تم إنشاء الحساب بنجاح");
  showSection("login");
});

document.getElementById("login-btn").addEventListener("click", () => {
  const email = document.getElementById("login-email").value.trim();
  const pass = document.getElementById("login-password").value;
  const account = findAccount(email);
  if(!account){ alert("البريد غير موجود"); return; }
  if(account.password !== pass){ alert("كلمة المرور خاطئة"); return; }
  alert("تم تسجيل الدخول بنجاح");
  menuModal.setAttribute("aria-hidden","true");
  document.body.style.overflow = "";
});

let tempEmail = "";
document.getElementById("send-code-btn").addEventListener("click", () => {
  const email = document.getElementById("forgot-email").value.trim();
  const account = findAccount(email);
  if(!account){ alert("البريد غير موجود"); return; }
  tempEmail = email;
  const code = Math.floor(100000 + Math.random()*900000);
  localStorage.setItem("verificationCode", code);
  alert("كود التحقق: " + code);
  showSection("code");
});

document.getElementById("verify-code-btn").addEventListener("click", () => {
  const entered = document.getElementById("verification-code").value.trim();
  const realCode = localStorage.getItem("verificationCode");
  if(entered === realCode){ showSection("reset"); } 
  else { alert("الكود غير صحيح"); }
});

document.getElementById("reset-password-btn").addEventListener("click", () => {
  const newPass = document.getElementById("new-password").value;
  const confirm = document.getElementById("confirm-password").value;
  if(!newPass || !confirm){ alert("الرجاء ملء جميع الحقول"); return; }
  if(newPass !== confirm){ alert("كلمة المرور وتأكيدها غير متطابقين"); return; }
  let accounts = JSON.parse(localStorage.getItem("accounts") || "[]");
  accounts = accounts.map(acc => {});
  localStorage.setItem("accounts", JSON.stringify(accounts));
  alert("تم تغيير كلمة السر بنجاح");
  showSection("login");
});

function handleCredentialResponse(response) {
  console.log("Google JWT:", response.credential);
  alert("تم تسجيل الدخول عبر Google بنجاح!");
  menuModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

window.handleCredentialResponse = handleCredentialResponse;