// script.js
// ฟอร์มจองโต๊ะ — ส่งข้อมูลไป comfirmation.html
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("bookingForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const date = document.getElementById("date").value;
      const time = document.getElementById("time").value;
      const guests = document.getElementById("guests").value;

      // ส่งข้อมูลไปหน้า comfirmation.html
      window.location.href =
        `comfirmation.html?name=${encodeURIComponent(name)}&date=${date}&time=${time}&guests=${guests}`;
    });
  }
});

// ===== ระบบสมัคร / เข้าสู่ระบบ =====
document.addEventListener("DOMContentLoaded", ()=>{
  // สมัครสมาชิก
  const registerForm = document.getElementById("registerForm");
  if(registerForm){
    registerForm.addEventListener("submit",(e)=>{
      e.preventDefault();
      const username = document.getElementById("username").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;
      if(!username || !email || !password){
        alert("กรุณากรอกข้อมูลให้ครบ");
        return;
      }

      const users = JSON.parse(localStorage.getItem("users")||"[]");
      if(users.find(u=>u.username===username)){
        alert("ชื่อผู้ใช้นี้มีอยู่แล้ว");
        return;
      }

      users.push({username,email,password});
      localStorage.setItem("users",JSON.stringify(users));
      alert("สมัครสมาชิกสำเร็จ! โปรดเข้าสู่ระบบ");
      window.location.href="login.html";
    });
  }

  // เข้าสู่ระบบ
  const loginForm = document.getElementById("loginForm");
  if(loginForm){
    loginForm.addEventListener("submit",(e)=>{
      e.preventDefault();
      const username = document.getElementById("loginUsername").value.trim();
      const password = document.getElementById("loginPassword").value;
      const users = JSON.parse(localStorage.getItem("users")||"[]");
      const user = users.find(u=>u.username===username && u.password===password);
      if(!user){
        alert("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
        return;
      }
      localStorage.setItem("currentUser",JSON.stringify(user));
      alert(`ยินดีต้อนรับ ${user.username}`);
      window.location.href="booking.html";
    });
  }

  // ป้องกันไม่ให้เข้า booking.html ถ้ายังไม่ล็อกอิน
  if(window.location.pathname.includes("booking.html")){
    const currentUser = JSON.parse(localStorage.getItem("currentUser")||"null");
    if(!currentUser){
      alert("กรุณาเข้าสู่ระบบก่อนจองโต๊ะ");
      window.location.href="login.html";
    }
  }
});
