/*\
title: $:/plugins/oeyoews/pele/startup.js
type: application/javascript
module-type: startup

\*/

exports.platforms = ['browser'];
exports.name = 'pele-startup';
exports.synchronous = true;

exports.startup = function () {
  const CodeBlockWidget =
    require('$:/core/modules/widgets/codeblock.js').codeblock;
  const createDownloadBtn = require('./createDownloadBtn.js');
  const runtime = require('./peleRuntime.js');

  const conflicts = runtime.getConflictingPlugins();
  if (conflicts.length > 0) {
    console.warn(
      '[pele] conflicts with ' +
        conflicts.join(', ') +
        '; skip rendering and leave mermaid in control',
    );
    return;
  }

  const pele = runtime.getPele();
  let renderCount = 0;

  CodeBlockWidget.prototype.peleRender = function () {
    const language = this.language;
    if (language !== 'mermaid') return;

    const domNode = this.domNodes[0];
    const mermaidText = domNode.textContent;
    domNode.className = 'pele-container';
    domNode.textContent = '';

    const diagramNode = this.document.createElement('div');
    diagramNode.className = 'pele-diagram';
    domNode.appendChild(diagramNode);

    renderCount += 1;
    const idPrefix = 'pele_' + Date.now() + '_' + renderCount;

    try {
      const diagram = pele.mount(diagramNode, mermaidText, {
        idPrefix,
        zoom: false,
        onError: function (error) {
          const message =
            (error && (error.message || error.shortMessage)) || String(error);
          diagramNode.textContent = message;
          diagramNode.style.color = 'red';
        },
      });

      domNode._peleDiagram = diagram;

      if (diagram.error) {
        const message = diagram.error.message || String(diagram.error);
        diagramNode.textContent = message;
        diagramNode.style.color = 'red';
        return;
      }

      const svg =
        (diagram.result && diagram.result.svg) ||
        (diagramNode.querySelector('svg') &&
          diagramNode.querySelector('svg').outerHTML);
      if (svg) {
        createDownloadBtn(domNode, svg);
      }
    } catch (e) {
      const message = e.message || String(e);
      diagramNode.textContent = message;
      diagramNode.style.color = 'red';
    }
  };
};
