// ส่วนที่ 3 — เจ้าของ: มายด์  ฟีเจอร์: สุ่มเมนูข้าวเที่ยง
// กติกาของทีม:
//   1) แก้เฉพาะไฟล์ parts/part3.js และ parts/part3.css เท่านั้น
//   2) ทำงานเฉพาะใน <section id="part3"> (ตัวแปร root ด้านล่าง)
//   3) ตั้งชื่อ class ขึ้นต้นด้วย p3- เช่น p3-btn, p3-title
//   4) ใช้ JavaScript ธรรมดา ไม่ใช้ React หรือไลบรารีจากอินเทอร์เน็ต
//   5) เขียนโค้ดทั้งหมดไว้ในฟังก์ชันนี้ ชื่อตัวแปรจะได้ไม่ชนกับเพื่อน
(function () {
  const root = document.getElementById("part3");
  if (!root) return;

  // ===== วางโค้ดฟีเจอร์ของคุณแทนที่ตัวอย่างข้างล่างนี้ =====
  root.innerHTML = `
    <h2 class="p3-title">สุ่มเมนูข้าวเที่ยง</h2>
    <p class="p3-text">คิดไม่ออกว่าจะกินอะไร กดปุ่มเลย</p>
    <button class="p3-btn">สุ่มเมนู</button>
    <p class="p3-out"></p>
  `;

  const menu = ["กะเพราหมูไข่ดาว", "ข้าวมันไก่", "ก๋วยเตี๋ยวต้มยำ", "ส้มตำไก่ย่าง", "ข้าวผัดหมู"];
  const btn = root.querySelector(".p3-btn");
  const out = root.querySelector(".p3-out");
  btn.addEventListener("click", function () {
    const i = Math.floor(Math.random() * menu.length);
    out.textContent = "วันนี้กิน: " + menu[i];
  });
  // ===== จบส่วนตัวอย่าง =====
})();
