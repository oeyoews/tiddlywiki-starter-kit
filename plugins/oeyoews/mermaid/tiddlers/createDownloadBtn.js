/*\
title: $:/plugins/oeyoews/mermaid/createDownloadBtn.js
type: application/javascript
module-type: library

\*/

const VISUAL_FULLSCREEN_CLASS = 'mermaid-visual-fullscreen';
const VISUAL_FULLSCREEN_BODY_CLASS = 'mermaid-visual-fullscreen-open';

let activeContainer = null;
let placeholder = null;
let originalParent = null;
let originalNextSibling = null;

function downloadSvg(svgContent, filename) {
  // 创建Blob对象
  const blob = new Blob([svgContent], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(blob);

  // 创建下载链接
  const link = document.createElement('a');
  link.href = url;
  link.download = filename || 'mermaid-diagram.svg';

  // 添加到文档并触发点击
  document.body.appendChild(link);
  link.click();

  // 清理
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function setFullscreenButtonTitle(element, title) {
  const fullscreenButton = element.querySelector('.mermaid-fullscreen-btn');
  if (fullscreenButton) {
    fullscreenButton.title = title;
  }
}

function onVisualFullscreenKeydown(event) {
  if (event.key === 'Escape' && activeContainer) {
    event.preventDefault();
    closeVisualFullscreen(activeContainer);
  }
}

function closeVisualFullscreen(element) {
  if (!element) return;

  element.classList.remove(VISUAL_FULLSCREEN_CLASS);
  document.body.classList.remove(VISUAL_FULLSCREEN_BODY_CLASS);
  setFullscreenButtonTitle(element, '全屏显示');

  if (placeholder && originalParent) {
    originalParent.insertBefore(element, originalNextSibling);
    placeholder.remove();
  }

  placeholder = null;
  originalParent = null;
  originalNextSibling = null;

  if (activeContainer === element) {
    activeContainer = null;
  }

  document.removeEventListener('keydown', onVisualFullscreenKeydown);
}

function openVisualFullscreen(element) {
  if (activeContainer && activeContainer !== element) {
    closeVisualFullscreen(activeContainer);
  }

  originalParent = element.parentNode;
  originalNextSibling = element.nextSibling;
  placeholder = document.createElement('div');
  placeholder.className = 'mermaid-fullscreen-placeholder';
  placeholder.style.height = `${element.offsetHeight}px`;
  originalParent.insertBefore(placeholder, element);

  document.body.appendChild(element);
  element.classList.add(VISUAL_FULLSCREEN_CLASS);
  document.body.classList.add(VISUAL_FULLSCREEN_BODY_CLASS);
  setFullscreenButtonTitle(element, '退出全屏');
  activeContainer = element;
  document.addEventListener('keydown', onVisualFullscreenKeydown);
}

function toggleFullscreen(element) {
  if (element.classList.contains(VISUAL_FULLSCREEN_CLASS)) {
    closeVisualFullscreen(element);
  } else {
    openVisualFullscreen(element);
  }
}

function createFullscreenBtn(domNode) {
  const fullscreenButton = document.createElement('button');
  const fullscreenIcon = $tw.wiki.getTiddlerText(
    '$:/plugins/oeyoews/mermaid/fullscreen-icon',
  );
  fullscreenButton.innerHTML = fullscreenIcon;
  fullscreenButton.title = '全屏显示';
  fullscreenButton.className = 'mermaid-fullscreen-btn';

  fullscreenButton.addEventListener('click', function (e) {
    e.stopPropagation(); // 防止事件冒泡
    toggleFullscreen(domNode);
  });

  // 添加按钮到DOM
  domNode.appendChild(fullscreenButton);
}

function createDownloadBtn(domNode, svgContent) {
  const downloadButton = document.createElement('button');
  const downloadIcon = $tw.wiki.getTiddlerText(
    '$:/plugins/oeyoews/mermaid/download-icon',
  );
  downloadButton.innerHTML = downloadIcon;
  downloadButton.title = 'Download SVG';
  downloadButton.className = 'mermaid-download-btn';

  downloadButton.addEventListener('click', function (e) {
    e.stopPropagation(); // 防止事件冒泡
    downloadSvg(svgContent, `mermaid-diagram-${Date.now()}.svg`);
  });

  // 添加按钮到DOM
  domNode.appendChild(downloadButton);

  // 添加全屏按钮
  createFullscreenBtn(domNode);
}

module.exports = createDownloadBtn;
