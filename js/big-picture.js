import { isEscapeKey } from './util.js';

const bigPicture = document.querySelector('.big-picture');
const bigPictureImage = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const socialComments = bigPicture.querySelector('.social__comments');
const socialCaption = bigPicture.querySelector('.social__caption');
const socialCommentCount = bigPicture.querySelector('.social__comment-count');
const shownCommentsCountElement = bigPicture.querySelector('.social__comment-shown-count');
const totalCommentsCountElement = bigPicture.querySelector('.social__comment-total-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const bigPictureCancel = bigPicture.querySelector('.big-picture__cancel');

const COMMENTS_PER_PAGE = 5;

let currentComments = [];
let shownCommentsCount = 0;

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeBigPicture();
  }
}

function closeBigPicture() {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
}

const createCommentElement = (comment) => {
  const commentElement = document.createElement('li');
  const avatar = document.createElement('img');
  const commentText = document.createElement('p');

  commentElement.classList.add('social__comment');

  avatar.classList.add('social__picture');
  avatar.src = comment.avatar;
  avatar.alt = comment.name;
  avatar.width = 35;
  avatar.height = 35;

  commentText.classList.add('social__text');
  commentText.textContent = comment.message;

  commentElement.append(avatar, commentText);

  return commentElement;
};

const renderComments = () => {
  const nextComments = currentComments.slice(
    shownCommentsCount,
    shownCommentsCount + COMMENTS_PER_PAGE
  );
  const fragment = document.createDocumentFragment();

  nextComments.forEach((comment) => {
    fragment.append(createCommentElement(comment));
  });

  socialComments.append(fragment);
  shownCommentsCount += nextComments.length;

  shownCommentsCountElement.textContent = shownCommentsCount;
  totalCommentsCountElement.textContent = currentComments.length;

  if (shownCommentsCount >= currentComments.length) {
    commentsLoader.classList.add('hidden');
  } else {
    commentsLoader.classList.remove('hidden');
  }
};

const openBigPicture = (photo) => {
  bigPictureImage.src = photo.url;
  bigPictureImage.alt = photo.description;
  likesCount.textContent = photo.likes;
  socialCaption.textContent = photo.description;

  socialComments.innerHTML = '';
  currentComments = photo.comments;
  shownCommentsCount = 0;

  socialCommentCount.classList.remove('hidden');
  renderComments();

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

bigPictureCancel.addEventListener('click', closeBigPicture);
commentsLoader.addEventListener('click', renderComments);

export { openBigPicture };
