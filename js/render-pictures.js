import { openBigPicture } from './big-picture.js';

const picturesContainer = document.querySelector('.pictures');
const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');

// Удаляем старые миниатюры при перерисовке (после переключения фильтра)
const removePhotos = () => {
  picturesContainer.querySelectorAll('.picture').forEach((picture) => picture.remove());
};

const createPictureElement = (photo) => {
  const element = pictureTemplate.cloneNode(true);
  const img = element.querySelector('.picture__img');
  img.src = photo.url;
  img.alt = photo.description;
  element.querySelector('.picture__likes').textContent = photo.likes;
  element.querySelector('.picture__comments').textContent = photo.comments.length;

  // Открываем полноэкранный просмотр и отменяем переход по ссылке #
  element.addEventListener('click', (evt) => {
    evt.preventDefault();
    openBigPicture(photo);
  });

  return element;
};

const renderPhotos = (photos) => {
  removePhotos();

  const fragment = document.createDocumentFragment();
  photos.forEach((photo) => fragment.appendChild(createPictureElement(photo)));
  picturesContainer.appendChild(fragment);
};

export { renderPhotos };
