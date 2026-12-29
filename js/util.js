const isEscapeKey = (evt) => evt.key === 'Escape';

const showAlert = (message) => {
  const alertElement = document.createElement('div');
  alertElement.classList.add('data-error');
  alertElement.textContent = message;
  alertElement.style.position = 'fixed';
  alertElement.style.zIndex = '1000';
  alertElement.style.top = '0';
  alertElement.style.left = '0';
  alertElement.style.width = '100%';
  alertElement.style.padding = '15px';
  alertElement.style.color = '#ffffff';
  alertElement.style.textAlign = 'center';
  alertElement.style.backgroundColor = '#d22856';

  document.body.append(alertElement);

  setTimeout(() => {
    alertElement.remove();
  }, 5000);
};

const debounce = (callback, timeoutDelay = 500) => {
  let timeoutId;

  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...args), timeoutDelay);
  };
};

export { isEscapeKey, showAlert, debounce };
