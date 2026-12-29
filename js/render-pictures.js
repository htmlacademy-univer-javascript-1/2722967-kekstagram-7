import { openBigPicture } from './big-picture.js';

const picturesContainer = document.querySelector('.pictures');
const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');

const removePhotos = () => {
  picturesContainer.querySelectorAll('.picture').forEach((picture) => {
    picture.remove();
  });
};

const createPictureElement = (photo) => {
  const pictureElement = pictureTemplate.cloneNode(true);
  const pictureImage = pictureElement.querySelector('.picture__img');

  pictureElement.dataset.id = photo.id;
  pictureImage.src = photo.url;
  pictureImage.alt = photo.description;
  pictureElement.querySelector('.picture__likes').textContent = photo.likes;
  pictureElement.querySelector('.picture__comments').textContent = photo.comments.length;

  pictureElement.addEventListener('click', (evt) => {
    evt.preventDefault();
    openBigPicture(photo);
  });

  return pictureElement;
};

const renderPhotos = (photos) => {
  removePhotos();

  const fragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    fragment.append(createPictureElement(photo));
  });

  picturesContainer.append(fragment);
};

export { renderPhotos };
