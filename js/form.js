import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';

const form = document.querySelector('.img-upload__form');
const uploadInput = document.querySelector('.img-upload__input');
const overlay = document.querySelector('.img-upload__overlay');
const cancelButton = document.querySelector('.img-upload__cancel');
const hashtagsInput = form.querySelector('.text__hashtags');
const commentInput = form.querySelector('.text__description');

const pristine = new Pristine(form);

const validateHashtags = (value) => {
  if (!value) {
    return true;
  }
  const tags = value.trim().split(/\s+/);
  if (tags.length > 5) {
    return false;
  }
  const lowerTags = tags.map((tag) => tag.toLowerCase());
  if (new Set(lowerTags).size !== lowerTags.length) {
    return false;
  }
  const regex = /^#[a-zа-яё0-9]{1,19}$/i;
  return tags.every((tag) => regex.test(tag));
};

const validateComment = (value) => value.length <= 140;

pristine.addValidator(
  hashtagsInput,
  validateHashtags,
  'Хэштег должен начинаться с #, содержать только буквы и цифры, не более 20 символов. Максимум 5 хэштегов без повторов.'
);

pristine.addValidator(
  commentInput,
  validateComment,
  'Длина комментария не может превышать 140 символов.'
);

function closeUploadModal() {
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  form.reset();
  uploadInput.value = '';
  pristine.reset();
  resetScale();
  resetEffects();
}

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape') {
    if (evt.target === hashtagsInput || evt.target === commentInput) {
      return;
    }
    evt.preventDefault();
    closeUploadModal();
  }
}

const onFileChange = () => {
  overlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

const onFormSubmit = (evt) => {
  evt.preventDefault();
  const isValid = pristine.validate();
  if (isValid) {
    form.submit();
  }
};

uploadInput.addEventListener('change', onFileChange);
cancelButton.addEventListener('click', closeUploadModal);
form.addEventListener('submit', onFormSubmit);
