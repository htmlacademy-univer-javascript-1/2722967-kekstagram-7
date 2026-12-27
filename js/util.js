export const getRandomInteger = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

export const getRandomArrayElement = (elements) => elements[getRandomInteger(0, elements.length - 1)];

export const isEscapeKey = (evt) => evt.key === 'Escape';

export const showAlert = (message, timeout = 5000) => {
  const alert = document.createElement('div');
  alert.classList.add('data-error');
  alert.style.position = 'absolute';
  alert.style.zIndex = '100';
  alert.style.left = '0';
  alert.style.top = '0';
  alert.style.right = '0';
  alert.style.padding = '10px 3px';
  alert.style.fontSize = '30px';
  alert.style.textAlign = 'center';
  alert.style.backgroundColor = 'red';
  alert.textContent = message;
  document.body.append(alert);
  setTimeout(() => alert.remove(), timeout);
};

// Устранение дребезга: вызывает функцию не чаще, чем раз в timeoutDelay мс
export const debounce = (callback, timeoutDelay = 500) => {
  let timeoutId;

  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...args), timeoutDelay);
  };
};
