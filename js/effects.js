const sliderElement = document.querySelector('.effect-level__slider');
const effectLevelValue = document.querySelector('.effect-level__value');
const uploadPreviewImg = document.querySelector('.img-upload__preview img');
const effectLevelContainer = document.querySelector('.img-upload__effect-level');
const effectsRadios = document.querySelectorAll('.effects__radio');

const EFFECTS = {
  none: { min: 0, max: 100, step: 1, filter: 'none', unit: '' },
  chrome: { min: 0, max: 1, step: 0.1, filter: 'grayscale', unit: '' },
  sepia: { min: 0, max: 1, step: 0.1, filter: 'sepia', unit: '' },
  marvin: { min: 0, max: 100, step: 1, filter: 'invert', unit: '%' },
  phobos: { min: 0, max: 3, step: 0.1, filter: 'blur', unit: 'px' },
  heat: { min: 1, max: 3, step: 0.1, filter: 'brightness', unit: '' }
};

let currentEffect = 'none';

noUiSlider.create(sliderElement, {
  range: { min: 0, max: 100 },
  start: 100,
  step: 1,
  connect: 'lower',
});

effectLevelContainer.classList.add('hidden');

sliderElement.noUiSlider.on('update', (values) => {
  const value = parseFloat(values[0]);

  if (currentEffect === 'none') {
    effectLevelValue.value = '';
    uploadPreviewImg.style.filter = 'none';
    return;
  }

  const effect = EFFECTS[currentEffect];
  effectLevelValue.value = value;
  uploadPreviewImg.style.filter = `${effect.filter}(${value}${effect.unit})`;
});

const onEffectChange = (evt) => {
  currentEffect = evt.target.value;
  const effect = EFFECTS[currentEffect];

  if (currentEffect === 'none') {
    effectLevelContainer.classList.add('hidden');
    uploadPreviewImg.style.filter = 'none';
    effectLevelValue.value = '';
    sliderElement.noUiSlider.updateOptions({
      range: { min: 0, max: 100 },
      start: 100,
      step: 1
    });
  } else {
    effectLevelContainer.classList.remove('hidden');
    sliderElement.noUiSlider.updateOptions({
      range: { min: effect.min, max: effect.max },
      start: effect.max,
      step: effect.step
    });
    uploadPreviewImg.style.filter = `${effect.filter}(${effect.max}${effect.unit})`;
    effectLevelValue.value = effect.max;
  }
};

effectsRadios.forEach((radio) => {
  radio.addEventListener('change', onEffectChange);
});

export const resetEffects = () => {
  currentEffect = 'none';
  effectLevelContainer.classList.add('hidden');
  uploadPreviewImg.style.filter = 'none';
  effectLevelValue.value = '';
  const noneRadio = document.querySelector('#effect-none');
  if (noneRadio) {
    noneRadio.checked = true;
  }
  sliderElement.noUiSlider.updateOptions({
    range: { min: 0, max: 100 },
    start: 100,
    step: 1
  });
};
