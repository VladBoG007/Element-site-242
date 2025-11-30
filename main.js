const boardSize = 100;
const board = document.getElementById('board');
const balanceDisplay = document.getElementById('balance');
const incomeDisplay = document.getElementById('incomeDisplay');
let balance = 100;

let selectedHouseType = null;
let selectedHousePrice = 0;
let selectedHouseIncome = 0;

// Создаем игровое поле 100x100 клеток
const cells = [];
for(let i = 0; i < boardSize * boardSize; i++) {
  const cell = document.createElement('div');
  cell.classList.add('cell');
  board.appendChild(cell);
  cells.push({element: cell, house: null});
}

// Выбор дома для покупки
const houseSelects = document.querySelectorAll('.house-select');
houseSelects.forEach(hs => {
  hs.addEventListener('click', () => {
    houseSelects.forEach(h => h.querySelector('.house-select-box').classList.remove('selected'));
    hs.querySelector('.house-select-box').classList.add('selected');

    selectedHouseType = hs.dataset.type;
    selectedHousePrice = +hs.dataset.price;
    selectedHouseIncome = +hs.dataset.income;
  });
});

// Построить дом по клику
cells.forEach(cellObj => {
  cellObj.element.addEventListener('click', () => {
    if (!selectedHouseType) return;
    if (cellObj.house) return;
    if (balance < selectedHousePrice) {
      alert('Недостаточно средств для покупки этого дома');
      return;
    }

    // Найти SVG выбранного дома в панели
    const selectedHouseSVG = document.querySelector(`.house-select[data-type="${selectedHouseType}"] .house-select-box svg`);
    if (!selectedHouseSVG) return;

    // Клонировать SVG
    const houseSVGClone = selectedHouseSVG.cloneNode(true);
    houseSVGClone.removeAttribute('width');
    houseSVGClone.removeAttribute('height');
    houseSVGClone.style.width = '30px';
    houseSVGClone.style.height = '30px';

    // Создаём div с классом дома
    const houseDiv = document.createElement('div');
    houseDiv.classList.add(selectedHouseType);

    // Вставляем в div клонированный SVG
    houseDiv.appendChild(houseSVGClone);

    // Очищаем клетку и добавляем div с SVG внутри
    cellObj.element.innerHTML = '';
    cellObj.element.appendChild(houseDiv);

    // Запоминаем данные о доме
    cellObj.house = {
      type: selectedHouseType,
      price: selectedHousePrice,
      income: selectedHouseIncome,
    };

    balance -= selectedHousePrice;
    updateBalanceDisplay();
    updateIncomeDisplay();
  });
});


function updateBalanceDisplay() {
  balanceDisplay.textContent = `Баланс: ${balance} coins`;
}
function updateIncomeDisplay() {
  let totalIncome = 0;
  for(const cell of cells) {
    if(cell.house) totalIncome += cell.house.income;
  }
  incomeDisplay.textContent = `Доход: ${totalIncome} coins/t`;
}

const secretPassword = "superSecret123"; // поменяйте на свой пароль

window.giveMoney = function(password, amount = 1000) {
  if (password === secretPassword) {
    balance += amount;
    updateBalanceDisplay();
    updateIncomeDisplay();
    console.log(`Успешно добавлено ${amount} coins. Новый баланс: ${balance}`);
  } else {
    console.log("Неверный пароль.");
  }
};

// Каждые 10 секунд начисляем доход от домов
setInterval(() => {
  let totalIncome = 0;
  for(const cell of cells) {
    if(cell.house) {
      totalIncome += cell.house.income;
    }
  }
  balance += totalIncome;
  updateBalanceDisplay();
  updateIncomeDisplay();
}, 10000);

// Инициализация отображений
updateBalanceDisplay();
updateIncomeDisplay();