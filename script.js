'use strict';

const getCountryData = function (country) {
  const btn = document.querySelector('.btn-country');
  const countriesContainer = document.querySelector('.countries');

  const request = new XMLHttpRequest();

  request.open('GET', `https://countries.dev/alpha/${country}`);
  request.send();

  request.addEventListener('load', function () {
    const response = JSON.parse(this.responseText);
    const data = Array.isArray(response) ? response[0] : response;

    console.log(data);

    const html = `
    <article class="country">
      <img class="country__img" 
     src="https://flagcdn.com/w320/${country.toLowerCase()}.png" />
      <div class="country__data">
        <h3 class="country__name">${data.name}</h3>
        <h4 class="country__region">${data.region}</h4>
        <p class="country__row">
          <span>👫</span>
          ${(data.population / 1000000).toFixed(1)} people
        </p>
        <p class="country__row">
          <span>🗣️</span>${data.languages[0].name}
        </p>
        <p class="country__row">
          <span>💰</span>${data.currencies[0].name}
        </p>
      </div>
    </article>
  `;

    countriesContainer.insertAdjacentHTML('beforeend', html);
    countriesContainer.style.opacity = 1;
  });
};

getCountryData('PT');
getCountryData('us');
getCountryData('IN');
