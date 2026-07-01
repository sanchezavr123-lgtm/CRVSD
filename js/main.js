const PRODUCT = {
  name: 'LINKIN SHORTS',
  price: 2900,
  delivery: 300,
  size: 'M',
  color: 'чёрный'
};

function formatRub(value){
  return `${value.toLocaleString('ru-RU')} р.`;
}

function getQty(){
  return Number(localStorage.getItem('crvsd_qty') || '1');
}

function setQty(qty){
  localStorage.setItem('crvsd_qty', String(Math.max(1, qty)));
  renderTotals();
}


function setupPaymentOptions(){
  const options = Array.from(document.querySelectorAll('.pay-option'));
  if(!options.length) return;

  const cardFields = document.querySelector('.card-fields');

  function selectPayment(option){
    options.forEach(item => {
      item.classList.remove('is-selected');
      const radio = item.querySelector('.radio');
      if(radio) radio.classList.remove('active');
    });

    option.classList.add('is-selected');
    const radio = option.querySelector('.radio');
    if(radio) radio.classList.add('active');

    const method = option.dataset.method || '';
    const isCard = method === 'card' || option.textContent.toLowerCase().includes('банковская карта');
    if(cardFields) cardFields.classList.toggle('is-hidden', !isCard);
  }

  const initial = options.find(item => item.querySelector('.radio.active')) || options[0];
  selectPayment(initial);

  options.forEach(option => {
    option.setAttribute('tabindex', '0');
    option.addEventListener('click', () => selectPayment(option));
    option.addEventListener('keydown', event => {
      if(event.key === 'Enter' || event.key === ' '){
        event.preventDefault();
        selectPayment(option);
      }
    });
  });
}

function addToCart(){
  if(!localStorage.getItem('crvsd_qty')) localStorage.setItem('crvsd_qty','1');
  location.href = 'cart.html';
}

function renderTotals(){
  const qty = getQty();
  const subtotal = PRODUCT.price * qty;
  const delivery = PRODUCT.delivery;
  const cartTotal = subtotal + delivery;

  document.querySelectorAll('[data-qty]').forEach(el => el.textContent = qty);
  document.querySelectorAll('[data-subtotal]').forEach(el => el.textContent = formatRub(subtotal));
  document.querySelectorAll('[data-total]').forEach(el => el.textContent = formatRub(cartTotal));
  document.querySelectorAll('[data-pay-total]').forEach(el => el.textContent = formatRub(subtotal));
}

document.addEventListener('DOMContentLoaded', () => {
  renderTotals();

  document.querySelectorAll('[data-add]').forEach(btn => btn.addEventListener('click', addToCart));
  document.querySelectorAll('[data-buy]').forEach(btn => btn.addEventListener('click', () => location.href = 'payment.html'));
  document.querySelectorAll('[data-checkout]').forEach(btn => btn.addEventListener('click', () => location.href = 'payment.html'));

  setupPaymentOptions();

  const minus = document.querySelector('[data-minus]');
  const plus = document.querySelector('[data-plus]');
  if(minus) minus.addEventListener('click', () => setQty(getQty() - 1));
  if(plus) plus.addEventListener('click', () => setQty(getQty() + 1));
});
