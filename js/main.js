import { getData } from './api.js';
import { showAlert } from './util.js';
import { renderPhotos } from './render-pictures.js';
import './big-picture.js';
import './upload-form.js';
import './effects.js';
import './scale.js';

getData()
  .then((photos) => renderPhotos(photos))
  .catch(() => showAlert('Не удалось загрузить фотографии'));
