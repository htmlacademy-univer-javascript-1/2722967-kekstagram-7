import { getData } from './api.js';
import { showAlert } from './util.js';
import { renderPhotos } from './render-pictures.js';
import { initFilters } from './filters.js';
import './upload-form.js';

getData()
  .then((photos) => {
    renderPhotos(photos);
    initFilters(photos);
  })
  .catch(() => {
    showAlert('Не удалось загрузить фотографии');
  });
