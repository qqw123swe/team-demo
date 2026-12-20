// ส่วนที่ 2 — เจ้าของ: ฟ้า  ฟีเจอร์: นับถอยหลังวันสอบ
// กติกาของทีม:
//   1) แก้เฉพาะไฟล์ parts/part2.js และ parts/part2.css เท่านั้น
//   2) ทำงานเฉพาะใน <section id="part2"> (ตัวแปร root ด้านล่าง)
//   3) ตั้งชื่อ class ขึ้นต้นด้วย p2- เช่น p2-btn, p2-title
//   4) ใช้ JavaScript ธรรมดา ไม่ใช้ React หรือไลบรารีจากอินเทอร์เน็ต
//   5) เขียนโค้ดทั้งหมดไว้ในฟังก์ชันนี้ ชื่อตัวแปรจะได้ไม่ชนกับเพื่อน
(function () {
  const root = document.getElementById("part2");
  if (!root) return;

  root.innerHTML = `
    <h2 class="p2-title">นับถอยหลังวันสอบ</h2>
    <p class="p2-text">เลือกวันสอบ แล้วกดปุ่ม จะรู้ว่าเหลือเวลาอ่านหนังสืออีกกี่วัน</p>
    <input class="p2-date" type="date">
    <button class="p2-btn">นับวัน</button>
    <p class="p2-out"></p>
  `;

  const dateBox = root.querySelector(".p2-date");
  const btn = root.querySelector(".p2-btn");
  const out = root.querySelector(".p2-out");

  btn.addEventListener("click", function () {
    if (dateBox.value === "") {
      out.textContent = "เลือกวันสอบก่อนนะ";
      return;
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const examDay = new Date(dateBox.value + "T00:00:00");
    const days = Math.round((examDay - today) / 86400000);

    if (days > 0) {
      out.textContent = "เหลืออีก " + days + " วัน สู้ ๆ!";
    } else if (days === 0) {
      out.textContent = "วันนี้วันสอบ โชคดีนะ!";
    } else {
      out.textContent = "วันสอบผ่านไปแล้ว " + (-days) + " วัน";
    }
  });
})();
