const CORRECT_PIN = '1234';            
const STORAGE_KEY = 'atm_balance_v1';  

let balance = parseFloat(localStorage.getItem(STORAGE_KEY)) || 3000;

const loginCard = document.getElementById('loginCard');
const actionsCard = document.getElementById('actionsCard');
const loginForm = document.getElementById('loginForm');
const pinInput = document.getElementById('pinInput');
const loginAlert = document.getElementById('loginAlert');

const actionAlert = document.getElementById('actionAlert');
const dynamicArea = document.getElementById('dynamicArea');
const inquiryBtn = document.getElementById('inquiryBtn');
const depositBtn = document.getElementById('depositBtn');
const withdrawBtn = document.getElementById('withdrawBtn');
const logoutBtn = document.getElementById('logoutBtn');

function showAlert(container, message, type='danger', timeout=2500){
  container.innerHTML = `
    <div class="alert alert-${type} py-2" role="alert" style="margin-bottom:0;">
      ${message}
    </div>`;
  if(timeout>0){
    setTimeout(()=> container.innerHTML='', timeout);
  }
}

function formatMoney(x){
    return Number(x).toLocaleString('en-US', { maximumFractionDigits: 2 });
  }

function saveBalance(){
  localStorage.setItem(STORAGE_KEY, balance);
}
function renderBalanceBox(){
  dynamicArea.innerHTML = `
    <div class="balance-box bg-info bg-opacity-20 border border-2">
      <div class="fw-semibold">Current balance: <span id="balValue">${formatMoney(balance)}</span> EGP</div>
    </div>`;
}
function clearDynamic(){
    dynamicArea.innerHTML = '';
  }


loginForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  const pin = pinInput.value.trim();
  if(pin === CORRECT_PIN){
    loginCard.classList.add('d-none');
    actionsCard.classList.remove('d-none');
    pinInput.value = '';
    clearDynamic();
  } else {
    alert('Incorrect PIN. Try again.');
    pinInput.select();
  }
});

inquiryBtn.addEventListener('click', ()=>{
  renderBalanceBox();
});

depositBtn.addEventListener('click', ()=>{
  dynamicArea.innerHTML = `
    <div class="mt-3">
      <label class="form-label">Enter deposit amount:</label>
      <div class="input-group">
        <input id="depositAmount" type="number" min="0.01" step="0.01" class="form-control" placeholder="Amount" />
        <button id="confirmDeposit" class="btn btn-primary">Confirm Deposit</button>
      </div>
    </div>
  `;
  document.getElementById('depositAmount').focus();

  document.getElementById('confirmDeposit').addEventListener('click', ()=>{
    const v = parseFloat(document.getElementById('depositAmount').value);
    if(!v || v <= 0){
      showAlert(actionAlert, 'Enter a valid amount greater than zero.', 'warning', 2500);
      return;
    }
    balance = +(balance + v).toFixed(2);
    saveBalance();
    renderBalanceBox();
    showAlert(actionAlert, `Deposit successful: ${formatMoney(v)} EGP.`, 'success', 3000);
  });
});

withdrawBtn.addEventListener('click', ()=>{
  dynamicArea.innerHTML = `
    <div class="mt-3">
      <label class="form-label">Enter withdraw amount:</label>
      <div class="input-group">
        <input id="withdrawAmount" type="number" min="0.01" step="0.01" class="form-control" placeholder="Amount" />
        <button id="confirmWithdraw" class="btn btn-warning">Confirm Withdraw</button>
      </div>
    </div>
  `;
  document.getElementById('withdrawAmount').focus();

  document.getElementById('confirmWithdraw').addEventListener('click', ()=>{
    const v = parseFloat(document.getElementById('withdrawAmount').value);
    if(!v || v <= 0){
      showAlert(actionAlert, 'Enter a valid amount greater than zero.', 'warning', 2500);
      return;
    }
    if(v > balance){
      showAlert(actionAlert, 'Insufficient balance for withdrawal.', 'danger', 3000);
      return;
    }
    balance = +(balance - v).toFixed(2);
    saveBalance();
    renderBalanceBox();
    showAlert(actionAlert, `Withdrawal successful: ${formatMoney(v)} EGP.`, 'success', 3000);
  });
});

logoutBtn.addEventListener('click', ()=>{
  actionsCard.classList.add('d-none');
  loginCard.classList.remove('d-none');
  clearDynamic();
  actionAlert.innerHTML = '';
  loginAlert.innerHTML = '';
});
