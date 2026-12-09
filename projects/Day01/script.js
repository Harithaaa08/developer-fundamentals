document
  .getElementById("expense-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    let expenseName = document.getElementById("expense-name").value;
    let expenseAmount = document.getElementById("expense-amount").value;

    const btn = document.createElement("button");
    btn.textContent = "Delete";
    btn.addEventListener("click", function () {
      expenseList.removeChild(btn.parentElement);
      let totalAmount = document.getElementById("total");
      totalAmount.textContent =
        parseFloat(totalAmount.textContent) - parseFloat(expenseAmount);
    });

    let expenseList = document.getElementById("expenses");
    const list = document.createElement("li");
    list.textContent = `${expenseName}: ₹${expenseAmount}`;
    expenseList.appendChild(list);
    list.appendChild(btn);

    let totalAmount = document.getElementById("total");
    totalAmount.textContent =
      parseFloat(totalAmount.textContent) + parseFloat(expenseAmount);
    this.reset();
  });
