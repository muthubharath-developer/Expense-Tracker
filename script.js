const form = document.getElementById("form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");
const list = document.getElementById("list");
const balance = document.getElementById("balance");

let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];

function updateUI() {
    list.innerHTML = "";

    let total = 0;

    transactions.forEach((transaction, index) => {

        total += Number(transaction.amount);

        const li = document.createElement("li");

        li.className =
            transaction.amount > 0
            ? "income"
            : "expense";

        li.innerHTML = `
            ${transaction.text}
            <span>₹${transaction.amount}</span>
            <button class="delete"
                onclick="deleteTransaction(${index})">
                X
            </button>
        `;

        list.appendChild(li);
    });

    balance.textContent = `₹${total}`;

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const transaction = {
        text: text.value,
        amount: Number(amount.value)
    };

    transactions.push(transaction);

    text.value = "";
    amount.value = "";

    updateUI();
});

function deleteTransaction(index) {
    transactions.splice(index, 1);
    updateUI();
}

updateUI();