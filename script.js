let loginScreen = document.querySelector(".login-screen");

let dashboardScreen = document.querySelector(".dashboard-screen");

let loginBtn = document.querySelector("#login-btn");

let logoutBtn = document.querySelector("#logout-btn");

let pinInput = document.querySelector("#pin");

let balanceText = document.querySelector("#balance");

let depositBalanceText = document.querySelector("#deposit-balance");

let withdrawBalanceText = document.querySelector("#withdraw-balance");

let currentBalanceText = document.querySelector("#current-balance");

let balanceBtn = document.querySelector("#balance-btn");

let balanceScreen = document.querySelector(".balance-screen");

let balanceBackBtn = document.querySelector("#balance-back-btn");

// History Selectors

let historyBtn = document.querySelector("#history-btn");

let historyScreen = document.querySelector(".history-screen");

let historyBackBtn = document.querySelector("#history-back-btn");

let clearHistoryBtn = document.querySelector("#clear-history-btn");

let transactionList = document.querySelector("#transaction-list");

let emptyHistory = document.querySelector("#empty-history");

function updateBalance() {
  balanceText.innerText = "$" + balance;

  depositBalanceText.innerText = "$" + balance;

  withdrawBalanceText.innerText = "$" + balance;

  currentBalanceText.innerText = "$" + balance;
}

let correctPin = "1234";

loginBtn.addEventListener("click", function () {
  let enteredPin = pinInput.value;
  if (enteredPin === "") {
    alert("Please enter your pin");
  } else if (enteredPin.length !== 4) {
    alert("Pin must be exactly of 4 digits");
    pinInput.value = "";
  } else if (isNaN(enteredPin)) {
    alert("Pin must contain only numbers");
    pinInput.value = "";
  } else if (enteredPin === correctPin) {
    loginScreen.style.display = "none";
    dashboardScreen.style.display = "flex";
    pinInput.value = "";
  } else {
    alert("Incorrect PIN");
    pinInput.value = "";
  }
});
//deposit Selectors

let depositBtn = document.querySelector("#deposit-btn");

let depositScreen = document.querySelector(".deposit-screen");

let depositAmount = document.querySelector("#deposit-amount");

let confirmDepositBtn = document.querySelector("#confirm-deposit");

let backDashboardBtn = document.querySelector("#back-dashboard");

// Withdraw Selectors

let withdrawBtn = document.querySelector("#withdraw-btn");

let withdrawScreen = document.querySelector(".withdraw-screen");

let withdrawAmount = document.querySelector("#withdraw-amount");

let confirmWithdrawBtn = document.querySelector("#confirm-withdraw");

let withdrawBackBtn = document.querySelector("#withdraw-back-btn");

let balance = 5000;

depositBtn.addEventListener("click", function () {
  depositAmount.value = "";

  dashboardScreen.style.display = "none";

  depositScreen.style.display = "flex";
});

confirmDepositBtn.addEventListener("click", function () {
  let amount = depositAmount.value;
  if (amount === "") {
    alert("Please enter an amount");
  } else if (isNaN(amount)) {
    alert("Please enter the numbers");
  } else if (amount <= 0) {
    alert("amount should be greater than zero");
  } else {
    amount = Number(amount);

    balance += amount;

    updateBalance();

    depositAmount.value = "";

    alert("Deposit Successful!");
    emptyHistory.style.display = "none";
    let transaction = document.createElement("div");
    transaction.classList.add("transaction-item");
    let type = document.createElement("span");
    type.innerText = "💰 Deposit";
    let type2 = document.createElement("span");
    type2.classList.add("deposit");
    type2.innerText = "+$" + amount;
    transaction.append(type);
    type.after(type2);
    transactionList.append(transaction);

    depositScreen.style.display = "none";

    dashboardScreen.style.display = "flex";
  }
});
backDashboardBtn.addEventListener("click", function () {
  depositScreen.style.display = "none";
  dashboardScreen.style.display = "flex";
});

withdrawBtn.addEventListener("click", function () {
  withdrawAmount.value = "";

  dashboardScreen.style.display = "none";

  withdrawScreen.style.display = "flex";
});

confirmWithdrawBtn.addEventListener("click", function () {
  let amount = withdrawAmount.value;

  if (amount === "") {
    alert("Please enter an amount");
  } else if (isNaN(amount)) {
    alert("Please enter numbers");
  } else if (amount <= 0) {
    alert("Amount should be greater than zero");
  } else {
    amount = Number(amount);
    if (amount > balance) {
      alert("Insufficient balance");
    } else {
      balance -= amount;

      updateBalance();

      withdrawAmount.value = "";

      alert("Withdraw Successful!");

      emptyHistory.style.display = "none";
      let transaction = document.createElement("div");
      transaction.classList.add("transaction-item");
      let type = document.createElement("span");
      type.innerText = "💸 withdraw";
      let type2 = document.createElement("span");
      type2.classList.add("withdraw");
      type2.innerText = "-$" + amount;
      transaction.append(type);
      type.after(type2);
      transactionList.append(transaction);

      withdrawScreen.style.display = "none";

      dashboardScreen.style.display = "flex";
    }
  }
});

withdrawBackBtn.addEventListener("click", function () {
  withdrawScreen.style.display = "none";

  dashboardScreen.style.display = "flex";
});

balanceBtn.addEventListener("click", function () {
  dashboardScreen.style.display = "none";

  balanceScreen.style.display = "flex";
});

balanceBackBtn.addEventListener("click", function () {
  balanceScreen.style.display = "none";

  dashboardScreen.style.display = "flex";
});

historyBtn.addEventListener("click", function () {
  dashboardScreen.style.display = "none";

  historyScreen.style.display = "flex";
});

historyBackBtn.addEventListener("click", function () {
  historyScreen.style.display = "none";

  dashboardScreen.style.display = "flex";
});

clearHistoryBtn.addEventListener("click", function () {
  let transactions = document.querySelectorAll(".transaction-item");
  for (let transaction of transactions) {
    transaction.remove();
  }
  emptyHistory.style.display = "block";
});

logoutBtn.addEventListener("click", function () {
  dashboardScreen.style.display = "none";
  loginScreen.style.display = "flex";
  pinInput.value = "";
});
