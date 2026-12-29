import { isEscapeKey } from './util.js';
import { sendData } from './api.js';
import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = document.querySelector('#upload-file');
const uploadOverlay = document.querySelector('.img-upload__overlay');
const uploadCancel = document.querySelector('.img-upload__cancel');
const uploadSubmit = uploadForm.querySelector('.img-upload__submit');

const previewImage = document.querySelector('.img-upload__preview img');
const effectPreviews = document.querySelectorAll('.effects__preview');

const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');

const successTemplate = document.querySelector('#success').content.querySelector('.success');
const errorTemplate = document.querySelector('#error').content.querySelector('.error');

const FILE_TYPES = ['gif', 'jpg', 'jpeg', 'png', 'webp'];
const DEFAULT_PREVIEW_SRC = 'img/upload-default-image.jpg';
const HASHTAG_REGEXP = /^#[a-zа-яё0-9]{1,19}$/i;
const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
});

const getHashtags = () => hashtagsInput.value.trim().split(/\s+/).filter(Boolean);

const validateHashtagsCount = () => getHashtags().length <= MAX_HASHTAGS;
const validateHashtagsFormat = () => getHashtags().every((hashtag) => HASHTAG_REGEXP.test(hashtag));

const validateHashtagsUnique = () => {
  const hashtags = getHashtags().map((hashtag) => hashtag.toLowerCase());

  return new Set(hashtags).size === hashtags.length;
};

const validateComment = () => descriptionInput.value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(hashtagsInput, validateHashtagsCount, 'Не более 5 хэштегов');
pristine.addValidator(hashtagsInput, validateHashtagsFormat, 'Хэштег должен начинаться с # и содержать от 2 до 20 символов');
pristine.addValidator(hashtagsInput, validateHashtagsUnique, 'Хэштеги не должны повторяться');
pristine.addValidator(descriptionInput, validateComment, 'Комментарий не должен быть длиннее 140 символов');

let previewUrl = null;
let successModal = null;
let errorModal = null;

const revokePreviewUrl = () => {
  if (previewUrl !== null) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = null;
  }
};

const resetUploadForm = () => {
  uploadForm.reset();
  pristine.reset();
  revokePreviewUrl();

  previewImage.src = DEFAULT_PREVIEW_SRC;

  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = '';
  });

  resetScale();
  resetEffects();
};

const closeUploadForm = () => {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  resetUploadForm();
  uploadInput.value = '';
};

const closeSuccess = () => {
  if (successModal !== null) {
    successModal.remove();
    successModal = null;
  }
};

const closeError = () => {
  if (errorModal !== null) {
    errorModal.remove();
    errorModal = null;
  }
};

const showSuccess = () => {
  successModal = successTemplate.cloneNode(true);
  document.body.append(successModal);

  successModal.querySelector('.success__button').addEventListener('click', closeSuccess);
  successModal.addEventListener('click', (evt) => {
    if (evt.target === successModal) {
      closeSuccess();
    }
  });
};

const showError = () => {
  errorModal = errorTemplate.cloneNode(true);
  document.body.append(errorModal);

  errorModal.querySelector('.error__button').addEventListener('click', closeError);
  errorModal.addEventListener('click', (evt) => {
    if (evt.target === errorModal) {
      closeError();
    }
  });
};

const onDocumentKeydown = (evt) => {
  if (!isEscapeKey(evt)) {
    return;
  }

  if (successModal !== null) {
    closeSuccess();
    return;
  }

  if (errorModal !== null) {
    closeError();
    return;
  }

  if (evt.target === hashtagsInput || evt.target === descriptionInput) {
    return;
  }

  if (!uploadOverlay.classList.contains('hidden')) {
    closeUploadForm();
  }
};

const isImageFile = (file) => {
  const fileExtension = file.name.split('.').pop().toLowerCase();

  return FILE_TYPES.includes(fileExtension);
};

const onUploadInputChange = () => {
  const file = uploadInput.files[0];

  if (!file || !isImageFile(file)) {
    uploadInput.value = '';
    return;
  }

  revokePreviewUrl();
  previewUrl = URL.createObjectURL(file);
  previewImage.src = previewUrl;

  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = `url("${previewUrl}")`;
  });

  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
};

const onUploadFormSubmit = (evt) => {
  evt.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  uploadSubmit.disabled = true;

  sendData(new FormData(uploadForm))
    .then(() => {
      closeUploadForm();
      showSuccess();
    })
    .catch(() => {
      showError();
    })
    .finally(() => {
      uploadSubmit.disabled = false;
    });
};

document.addEventListener('keydown', onDocumentKeydown);
uploadInput.addEventListener('change', onUploadInputChange);
uploadCancel.addEventListener('click', closeUploadForm);
uploadForm.addEventListener('submit', onUploadFormSubmit);
