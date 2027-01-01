/*\
title: $:/plugins/oeyoews/pele/createDownloadBtn.js
type: application/javascript
module-type: library

\*/

const VISUAL_FULLSCREEN_CLASS = 'pele-visual-fullscreen';
const VISUAL_FULLSCREEN_BODY_CLASS = 'pele-visual-fullscreen-open';

let activeContainer = null;
let placeholder = null;
let originalParent = null;
let originalNextSibling = null;

function downloadSvg(svgContent, filename) {
  const blob = new Blob([svgContent], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename || 'pele-diagram.svg';

  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function setFullscreenButtonTitle(element, title) {
  const fullscreenButton = element.querySelector('.pele-fullscreen-btn');
  if (fullscreenButton) {
    fullscreenButton.title = title;
  }
}

function refreshDiagram(element) {
  if (element && element._peleDiagram && element._peleDiagram.refresh) {
    element._peleDiagram.refresh();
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
  refreshDiagram(element);
}

function openVisualFullscreen(element) {
  if (activeContainer && activeContainer !== element) {
    closeVisualFullscreen(activeContainer);
  }

  originalParent = element.parentNode;
  originalNextSibling = element.nextSibling;
  placeholder = document.createElement('div');
  placeholder.className = 'pele-fullscreen-placeholder';
  placeholder.style.height = `${element.offsetHeight}px`;
  originalParent.insertBefore(placeholder, element);

  document.body.appendChild(element);
  element.classList.add(VISUAL_FULLSCREEN_CLASS);
  document.body.classList.add(VISUAL_FULLSCREEN_BODY_CLASS);
  setFullscreenButtonTitle(element, '退出全屏');
  activeContainer = element;
  document.addEventListener('keydown', onVisualFullscreenKeydown);
  refreshDiagram(element);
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
    '$:/plugins/oeyoews/pele/fullscreen-icon',
  );
  fullscreenButton.innerHTML = fullscreenIcon;
  fullscreenButton.title = '全屏显示';
  fullscreenButton.className = 'pele-fullscreen-btn';

  fullscreenButton.addEventListener('click', function (e) {
    e.stopPropagation();
    toggleFullscreen(domNode);
  });

  domNode.appendChild(fullscreenButton);
}

function createDownloadBtn(domNode, svgContent) {
  const downloadButton = document.createElement('button');
  const downloadIcon = $tw.wiki.getTiddlerText(
    '$:/plugins/oeyoews/pele/download-icon',
  );
  downloadButton.innerHTML = downloadIcon;
  downloadButton.title = 'Download SVG';
  downloadButton.className = 'pele-download-btn';

  downloadButton.addEventListener('click', function (e) {
    e.stopPropagation();
    const latestSvg =
      (domNode._peleDiagram &&
        domNode._peleDiagram.result &&
        domNode._peleDiagram.result.svg) ||
      svgContent;
    downloadSvg(latestSvg, `pele-diagram-${Date.now()}.svg`);
  });

  domNode.appendChild(downloadButton);
  createFullscreenBtn(domNode);
}

module.exports = createDownloadBtn;
