// เข้าถึง Element
const form = document.getElementById("transaction-form");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const totalIncomeEl = document.getElementById("total-income");
const totalExpenseEl = document.getElementById("total-expense");
const balanceEl = document.getElementById("balance");
const transactionList = document.getElementById("transaction-list");

// Array เก็บข้อมูลเริ่มต้น
let transactions = [
  { id: 1, title: "เงินค่าขนม", amount: 1000, type: "income" },
  { id: 2, title: "ค่าอาหาร", amount: 80, type: "expense" },
  { id: 3, title: "ค่าเดินทาง", amount: 50, type: "expense" },
  { id: 4, title: "รับจ้างทั่วไป", amount: 500, type: "income" },
  { id: 5, title: "ค่าอุปกรณ์การเรียน", amount: 120, type: "expense" }
];

// ฟังก์ชันคำนวณสรุปยอด
function updateSummary() {
  const totalIncome = transactions
    .filter(item => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpense = transactions
    .filter(item => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const balance = totalIncome - totalExpense;

  totalIncomeEl.textContent = totalIncome;
  totalExpenseEl.textContent = totalExpense;
  balanceEl.textContent = balance;
}

// ฟังก์ชันแสดงรายการ
function renderTransactions() {
  transactionList.innerHTML = "";

  transactions.forEach(function (transaction) {
    const listItem = document.createElement("li");

    // กำหนดเครื่องหมาย + สำหรับรายรับ และ - สำหรับรายจ่าย
    const symbol = transaction.type === "income" ? "+" : "-";
    listItem.textContent = `${transaction.title} : ${symbol}${transaction.amount} บาท (${transaction.type}) `;

    // กำหนดสีตามประเภทรายการ (เขียว=รายรับ, แดง=รายจ่าย)
    if (transaction.type === "income") {
      listItem.style.color = "green";
    } else {
      listItem.style.color = "red";
    }

    // ปุ่มลบ
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "ลบ";
    deleteBtn.onclick = function() {
      removeTransaction(transaction.id);
    };

    listItem.appendChild(deleteBtn);
    transactionList.appendChild(listItem);
  });
}

// ฟังก์ชันลบรายการ
function removeTransaction(id) {
  // ยืนยันก่อนทำการลบ
  const isConfirm = confirm("คุณต้องการลบรายการนี้ใช่หรือไม่?");
  if (isConfirm) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    renderTransactions();
    updateSummary();
  }
}

// รับข้อมูลจากฟอร์ม
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = titleInput.value;
  const amount = Number(amountInput.value);
  const type = typeInput.value;

  const transaction = {
    id: Date.now(),
    title: title,
    amount: amount,
    type: type
  };

  transactions.push(transaction);

  renderTransactions();
  updateSummary();
  form.reset();
});

// เรียกทำงานครั้งแรก
renderTransactions();
updateSummary();