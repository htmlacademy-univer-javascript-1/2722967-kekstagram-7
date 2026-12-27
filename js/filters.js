import { debounce } from './util.js';
import { renderPhotos } from './render-pictures.js';

const filtersContainer = document.querySelector('.img-filters');
const filterButtons = filtersContainer.querySelectorAll('.img-filters__button');

const RANDOM_COUNT = 10;

const getDefaultPhotos = (photos) => photos.slice();

const getRandomPhotos = (photos) =>
  photos.slice().sort(() => Math.random() - 0.5).slice(0, RANDOM_COUNT);

const getDiscussedPhotos = (photos) =>
  photos.slice().sort((a, b) => b.comments.length - a.comments.length);

const filterHandlers = {
  'filter-default': getDefaultPhotos,
  'filter-random': getRandomPhotos,
  'filter-discussed': getDiscussedPhotos,
};

let currentPhotos = [];

const updatePhotos = (filterId) => {
  const getFilteredPhotos = filterHandlers[filterId] || getDefaultPhotos;
  renderPhotos(getFilteredPhotos(currentPhotos));
};

const debouncedUpdatePhotos = debounce(updatePhotos, 500);

const onFilterClick = (evt) => {
  const clickedButton = evt.target.closest('.img-filters__button');

  if (!clickedButton) {
    return;
  }

  evt.preventDefault();

  filterButtons.forEach((button) => button.classList.remove('img-filters__button--active'));
  clickedButton.classList.add('img-filters__button--active');

  debouncedUpdatePhotos(clickedButton.id);
};

const initFilters = (photos) => {
  currentPhotos = photos;
  filtersContainer.classList.remove('img-filters--inactive');
  filtersContainer.addEventListener('click', onFilterClick);
};

export { initFilters };
