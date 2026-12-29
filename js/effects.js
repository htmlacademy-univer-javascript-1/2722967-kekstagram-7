const sliderElement = document.querySelector('.effect-level__slider');
const effectLevelValue = document.querySelector('.effect-level__value');
const uploadPreviewImage = document.querySelector('.img-upload__preview img');
const effectLevelContainer = document.querySelector('.img-upload__effect-level');
const effectsRadios = document.querySelectorAll('.effects__radio');

const EFFECTS = {
  none: {
    min: 0,
    max: 100,
    step: 1,
    filter: 'none',
    unit: '',
  },
  chrome: {
    min: 0,
    max: 1,
    step: 0.1,
    filter: 'grayscale',
    unit: '',
  },
  sepia: {
    min: 0,
    max: 1,
    step: 0.1,
    filter: 'sepia',
    unit: '',
  },
  marvin: {
    min: 0,
    max: 100,
    step: 1,
    filter: 'invert',
    unit: '%',
  },
  phobos: {
    min: 0,
    max: 3,
    step: 0.1,
    filter: 'blur',
    unit: 'px',
  },
  heat: {
    min: 1,
    max: 3,
    step: 0.1,
    filter: 'brightness',
    unit: '',
  },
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
    uploadPreviewImage.style.filter = 'none';
    return;
  }

  const effect = EFFECTS[currentEffect];
  effectLevelValue.value = value;
  uploadPreviewImage.style.filter = `${effect.filter}(${value}${effect.unit})`;
});

const onEffectChange = (evt) => {
  currentEffect = evt.target.value;
  const effect = EFFECTS[currentEffect];

  if (currentEffect === 'none') {
    effectLevelContainer.classList.add('hidden');
    uploadPreviewImage.style.filter = 'none';
    effectLevelValue.value = '';
    sliderElement.noUiSlider.updateOptions({
      range: { min: 0, max: 100 },
      start: 100,
      step: 1,
    });
    return;
  }

  effectLevelContainer.classList.remove('hidden');
  sliderElement.noUiSlider.updateOptions({
    range: { min: effect.min, max: effect.max },
    start: effect.max,
    step: effect.step,
  });
  effectLevelValue.value = effect.max;
  uploadPreviewImage.style.filter = `${effect.filter}(${effect.max}${effect.unit})`;
};

effectsRadios.forEach((radio) => {
  radio.addEventListener('change', onEffectChange);
});

const resetEffects = () => {
  currentEffect = 'none';
  effectLevelContainer.classList.add('hidden');
  uploadPreviewImage.style.filter = 'none';
  effectLevelValue.value = '';
  document.querySelector('#effect-none').checked = true;

  sliderElement.noUiSlider.updateOptions({
    range: { min: 0, max: 100 },
    start: 100,
    step: 1,
  });
};

export { resetEffects };
