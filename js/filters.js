import { debounce } from './util.js';
import { renderPhotos } from './render-pictures.js';

const filtersContainer = document.querySelector('.img-filters');
const filterButtons = filtersContainer.querySelectorAll('.img-filters__button');

const RANDOM_COUNT = 10;

let currentPhotos = [];

const getRandomPhotos = (photos) => {
  const shuffledPhotos = photos.slice();

  for (let index = shuffledPhotos.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    const temporaryPhoto = shuffledPhotos[index];

    shuffledPhotos[index] = shuffledPhotos[randomIndex];
    shuffledPhotos[randomIndex] = temporaryPhoto;
  }

  return shuffledPhotos.slice(0, RANDOM_COUNT);
};

const getDiscussedPhotos = (photos) =>
  photos.slice().sort((firstPhoto, secondPhoto) =>
    secondPhoto.comments.length - firstPhoto.comments.length
  );

const getFilteredPhotos = (filterId) => {
  if (filterId === 'filter-random') {
    return getRandomPhotos(currentPhotos);
  }

  if (filterId === 'filter-discussed') {
    return getDiscussedPhotos(currentPhotos);
  }

  return currentPhotos.slice();
};

const updatePhotos = (filterId) => {
  renderPhotos(getFilteredPhotos(filterId));
};

const debouncedUpdatePhotos = debounce(updatePhotos, 500);

const onFilterClick = (evt) => {
  const clickedButton = evt.target.closest('.img-filters__button');

  if (!clickedButton || !filtersContainer.contains(clickedButton)) {
    return;
  }

  evt.preventDefault();

  filterButtons.forEach((button) => {
    button.classList.remove('img-filters__button--active');
  });
  clickedButton.classList.add('img-filters__button--active');

  debouncedUpdatePhotos(clickedButton.id);
};

filtersContainer.addEventListener('click', onFilterClick);

const initFilters = (photos) => {
  currentPhotos = photos.slice();
  filtersContainer.classList.remove('img-filters--inactive');
};

export { initFilters };
