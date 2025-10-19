const form = document.getElementById('expense-form');
const nameInput = document.getElementById('name');
const amountInput = document.getElementById('amount');
const categoryInput = document.getElementById('category');
const list = document.getElementById('expense-list');
const totalDisplay = document.getElementById('total');
const categorySummary = document.getElementById('category-summary');
const themeToggle = document.getElementById('toggle-theme');

let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

function updateUI() {
  list.innerHTML = '';
  categorySummary.innerHTML = '';
  let total = 0;
  const categoryTotals = {};

  expenses.forEach((expense, index) => {
    total += expense.amount;
    categoryTotals[expense.category] = (categoryTotals[expense.category] || 0) + expense.amount;

    const li = document.createElement('li');
    li.innerHTML = `
      ${expense.name} - $${expense.amount} (${expense.category})
      <button onclick="deleteExpense(${index})">❌</button>
    `;
    list.appendChild(li);
  });

  totalDisplay.textContent = total;

  for (const [cat, amt] of Object.entries(categoryTotals)) {
    const div = document.createElement('div');
    div.className = 'category-card';
    div.textContent = `${cat}: $${amt}`;
    categorySummary.appendChild(div);
  }

  localStorage.setItem('expenses', JSON.stringify(expenses));
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  updateUI();
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = nameInput.value;
  const amount = parseFloat(amountInput.value);
  const category = categoryInput.value;
  expenses.push({ name, amount, category });
  nameInput.value = '';
  amountInput.value = '';
  updateUI();
});

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

updateUI();
