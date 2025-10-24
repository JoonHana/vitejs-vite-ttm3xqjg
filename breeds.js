const apiRandomDogs = 'https://dog.ceo/api/breeds/image/random/42';
const apiAllBreeds = 'https://dog.ceo/api/breeds/list/all';

const header = document.getElementById('header');
const main = document.getElementById('main');
const input = document.getElementById('filter-text');
const button = document.getElementById('filter-button');
const select = document.getElementById('filter-select');
const more = document.getElementById('more');
const tothetop = document.getElementById('tothetop');
const reset = document.getElementById('reset');

const currentDog = [];

function displayDogs(item) {
  const dogImgDiv = document.createElement('div');
  dogImgDiv.classList.add('flex-item');
  dogImgDiv.innerHTML = `
      <img src=${item}>
      `;
  main.appendChild(dogImgDiv);
}

window.addEventListener('load', async function () {
  try {
    const res1 = await fetch(apiRandomDogs);
    const data1 = await res1.json();
    data1.message.forEach(function (item) {
      currentDog.push(item);
      displayDogs(item);
    });
  } catch (error) {
    console.error('랜덤 강아지 불러오기 실패:', error);
  }

  try {
    const res2 = await fetch(apiAllBreeds);
    const data2 = await res2.json();
    Object.keys(data2.message).forEach(function (item) {
      const option = document.createElement('option');
      option.textContent = item;
      option.value = item;
      select.appendChild(option);
    });
  } catch (error) {
    console.error('견종 목록 불러오기 실패:', error);
  }
});

button.addEventListener('click', function () {
  main.innerHTML = '';
  let filteredDogs = currentDog.filter(function (item) {
    return item.indexOf(input.value) !== -1;
  });

  input.value = '';

  filteredDogs.forEach(function (item) {
    displayDogs(item);
  });
});

select.addEventListener('change', function () {
  main.innerHTML = '';
  let filteredDogs = currentDog.filter(function (item) {
    return item.indexOf(select.value) !== -1;
  });

  filteredDogs.forEach(function (item) {
    displayDogs(item);
  });
});

more.addEventListener('click', async function () {
  try {
    const res = await fetch(apiRandomDogs);
    const data = await res.json();
    data.message.forEach(function (item) {
      currentDog.push(item);
      displayDogs(item);
    });
  } catch (error) {
    console.error('추가 강아지 불러오기 실패:', error);
  }
});

tothetop.addEventListener('click', function () {
  window.scrollTo({ top: 0 });
});

reset.addEventListener('click', async function () {
  main.innerHTML = '';
  try {
    const res1 = await fetch(apiRandomDogs);
    const data1 = await res1.json();
    data1.message.forEach(function (item) {
      currentDog.push(item);
      displayDogs(item);
    });
  } catch (error) {
    console.error('랜덤 강아지 불러오기 실패:', error);
  }
});
