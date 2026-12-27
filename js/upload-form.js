import { isEscapeKey } from './util.js';
import { sendData } from './api.js';

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = document.querySelector('#upload-file');
const uploadOverlay = document.querySelector('.img-upload__overlay');
const uploadCancel = document.querySelector('#upload-cancel');
const uploadSubmit = uploadForm.querySelector('.img-upload__submit');

const previewImage = document.querySelector('.img-upload__preview img');
const effectPreviews = document.querySelectorAll('.effects__preview');
const scaleValue = uploadForm.querySelector('.scale__control--value');
const effectNone = uploadForm.querySelector('#effect-none');

const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');

const successTemplate = document.querySelector('#success').content.querySelector('.success');
const errorTemplate = document.querySelector('#error').content.querySelector('.error');

const FILE_TYPES = ['gif', 'jpg', 'jpeg', 'png', 'webp'];
const DEFAULT_PREVIEW_SRC = 'img/upload-default-image.jpg';

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
});

// Валидация хэштегов и комментария
const HASHTAG_REGEXP = /^#[a-zа-яё0-9]{1,19}$/i;
const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;

const getHashtags = () => hashtagsInput.value.trim().split(/\s+/).filter(Boolean);

const validateHashtagsCount = () => getHashtags().length <= MAX_HASHTAGS;
const validateHashtagsFormat = () => getHashtags().every((tag) => HASHTAG_REGEXP.test(tag));
const validateHashtagsUnique = () => {
  const tags = getHashtags().map((tag) => tag.toLowerCase());
  return new Set(tags).size === tags.length;
};
const validateComment = () => descriptionInput.value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(hashtagsInput, validateHashtagsCount, 'Не более 5 хэштегов');
pristine.addValidator(hashtagsInput, validateHashtagsFormat, 'Некорректный хэштег');
pristine.addValidator(hashtagsInput, validateHashtagsUnique, 'Хэштеги не должны повторяться');
pristine.addValidator(descriptionInput, validateComment, 'Комментарий не более 140 символов');

let previewUrl = null;

const revokePreviewUrl = () => {
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = null;
  }
};

// Сброс формы, предпросмотра и состояния масштаба/эффектов
const resetUploadForm = () => {
  uploadForm.reset();
  pristine.reset();

  revokePreviewUrl();
  previewImage.src = DEFAULT_PREVIEW_SRC;
  previewImage.style.transform = 'scale(1)';
  previewImage.style.filter = 'none';

  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = '';
  });

  scaleValue.value = '100%';
  effectNone.checked = true;
  effectNone.dispatchEvent(new Event('change', { bubbles: true }));
};

const closeUploadForm = () => {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  resetUploadForm();
  uploadInput.value = '';
};

// Модалки успеха и ошибки
let successModal = null;
let errorModal = null;

const closeSuccess = () => {
  if (successModal) {
    successModal.remove();
    successModal = null;
  }
};

const closeError = () => {
  if (errorModal) {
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

// Escape: закрывает модалки, а если их нет саму форму
const onDocumentKeydown = (evt) => {
  if (!isEscapeKey(evt)) {
    return;
  }

  // В полях ввода Escape не должен закрывать форму
  if (evt.target === hashtagsInput || evt.target === descriptionInput) {
    return;
  }

  if (successModal) {
    closeSuccess();
    return;
  }

  if (errorModal) {
    closeError();
    return;
  }

  if (!uploadOverlay.classList.contains('hidden')) {
    closeUploadForm();
  }
};

document.addEventListener('keydown', onDocumentKeydown);

// При выборе файла подставляем его в предпросмотр и превью эффектов
uploadInput.addEventListener('change', () => {
  const file = uploadInput.files[0];
  if (!file) {
    return;
  }

  const fileName = file.name.toLowerCase();
  const isImage = FILE_TYPES.some((type) => fileName.endsWith(type));

  if (isImage) {
    revokePreviewUrl();
    previewUrl = URL.createObjectURL(file);
    previewImage.src = previewUrl;

    effectPreviews.forEach((preview) => {
      preview.style.backgroundImage = `url(${previewUrl})`;
    });
  }

  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
});

// Кнопка «Закрыть» имеет type="reset" сброс формы произойдёт сам
uploadCancel.addEventListener('click', closeUploadForm);

// Синхронизируем состояние Pristine при любом reset формы
uploadForm.addEventListener('reset', () => {
  pristine.reset();
});

uploadForm.addEventListener('submit', (evt) => {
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
});
