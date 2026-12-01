const services = {
  Барбершоп: [
    ['Мужская стрижка', '1 300–2 000 ₽'],
    ['Оформление бороды', '1 200–1 700 ₽'],
    ['Стрижка и оформление бороды', '2 300–3 400 ₽'],
    ['Бритьё головы лезвием', '1 700–2 000 ₽'],
    ['Уход за лицом', '1 200–1 500 ₽'],
    ['Скрабирование лица', '500–700 ₽'],
    ['Коррекция воском', '500 ₽'],
    ['Патчи под глаза', '500 ₽'],
    ['Камуфляж седины головы', '1 000–1 200 ₽'],
    ['Камуфляж седины бороды', '1 000–1 200 ₽'],
    ['Две мужские стрижки', '2 500–3 800 ₽'],
    ['Отец и сын', '2 400–3 700 ₽'],
    ['Стрижка и уход за лицом', '2 200–3 000 ₽'],
    ['Укладка и окантовка', '1 000–1 500 ₽']
  ],
  Тату: [
    ['Консультация', 'Уточнить у мастера'],
    ['Тату до 6 см', 'от 3 000 ₽'],
    ['Тату от 6 до 10 см', 'от 5 000 ₽'],
    ['Тату от 20 до 50 см', 'от 12 000 ₽'],
    ['Тату более 50 см, крупные зоны', 'от 24 000 ₽'],
    ['Лазерное удаление тату на теле', '1 000 ₽']
  ],
  Пирсинг: [
    ['Прокол мочки', '800 ₽ за прокол'],
    ['Классический прокол хряща', '1 000 ₽'],
    ['Сложный прокол хряща', '1 200 ₽'],
    ['Прокол брови или носа', '1 000 ₽'],
    ['Прокол губы, языка или пупка', '1 200 ₽'],
    ['Прокол сосков', '1 700 ₽ за пару'],
    ['Замена украшения', '700–1 200 ₽']
  ]
};
const team = {
  Барберы: [
    ['anatoly', 'Анатолий', 'Шеф-барбер'], ['denis', 'Денис', 'Шеф-барбер'],
    ['alexander', 'Александр', 'Старший барбер'], ['eva', 'Ева', 'Барбер'], ['ilfat', 'Ильфат', 'Барбер']
  ],
  'Тату-мастера': [
    ['ildar', 'Ильдар', 'Ведущий тату-мастер'], ['azat', 'Азат', 'Ведущий тату-мастер'],
    ['dmitry', 'Дмитрий', 'Старший тату-мастер'], ['alfred', 'Альфред', 'Тату-мастер'],
    ['sasha', 'Саша', 'Тату-мастер'], ['elvina', 'Эльвина', 'Тату-мастер'],
    ['gulnaz', 'Гульназ', 'Тату-мастер'], ['nikolay', 'Николай', 'Тату-мастер']
  ]
};
function filters(id, options, select) {
  const group = document.getElementById(id);
  for (const option of options) {
    const button = document.createElement('button');
    button.textContent = option;
    button.onclick = () => {
      for (const item of group.children) item.setAttribute('aria-pressed', String(item === button));
      select(option);
    };
    group.append(button);
  }
  group.firstElementChild.click();
}
const more = document.getElementById('more');
let category, expanded;
function renderPrices() {
  const rows = services[category];
  const visible = expanded ? rows : rows.slice(0, 4);
  document.getElementById('service-list').innerHTML = visible.map(([name, price]) =>
    '<div class="service"><strong>' + name + '</strong><span>' + price + '</span></div>').join('');
  more.textContent = expanded ? 'Свернуть прайс' : 'Показать весь прайс (' + rows.length + ')';
  more.setAttribute('aria-expanded', String(expanded));
}
more.setAttribute('aria-controls', 'service-list');
more.onclick = () => { expanded = !expanded; renderPrices(); };
filters('service-filter', Object.keys(services), option => { category = option; expanded = false; renderPrices(); });
filters('team-filter', Object.keys(team), option => {
  const people = document.getElementById('people');
  people.replaceChildren();
  for (const [file, name, role] of team[option]) {
    const card = document.createElement('button');
    card.className = 'person';
    card.setAttribute('aria-haspopup', 'dialog');
    card.innerHTML = '<img loading="lazy" alt="" src="media/' + file + '.webp"><strong>' + name + '</strong><small>' + role + '</small>';
    card.onclick = () => {
      const profile = document.getElementById('profile');
      profile.querySelector('img').src = card.querySelector('img').src;
      document.getElementById('profile-name').textContent = name;
      document.getElementById('profile-role').textContent = role;
      const barber = option === 'Барберы';
      document.getElementById('profile-prices').innerHTML = services[barber ? 'Барбершоп' : 'Тату'].map(([label, price]) =>
        '<div class="service"><strong>' + label + '</strong><span>' + price + '</span></div>').join('');
      document.getElementById('profile-link').href = document.querySelectorAll('#booking a')[barber ? 0 : 1].href;
      profile.showModal();
      profile.scrollTop = 0;
    };
    people.append(card);
  }
});
const dialog = document.getElementById('booking');
document.querySelectorAll('[data-book]').forEach(button => button.onclick = () => dialog.showModal());
dialog.setAttribute('aria-label', 'Онлайн-запись');
dialog.querySelector('.close').onclick = () => dialog.close();
dialog.onclick = event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
};
const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = () => setMenu(false);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
});

document.querySelector('#profile .close').onclick = () => document.getElementById('profile').close();
