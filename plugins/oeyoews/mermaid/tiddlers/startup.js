/*\
title: $:/plugins/oeyoews/mermaid/startup.js
type: application/javascript
module-type: startup

\*/

exports.platforms = ['browser'];
exports.name = 'mermaid-startup';
exports.synchronous = true;

exports.startup = function () {
  const CodeBlockWidget =
    require('$:/core/modules/widgets/codeblock.js').codeblock;
  const createDownloadBtn = require('./createDownloadBtn.js');
  const runtime = require('./mermaidRuntime.js');

  runtime.ensureReady();

  let renderCount = 0;

  CodeBlockWidget.prototype.mermaidRender = async function () {
    const language = this.language;
    if (language !== 'mermaid') return;

    const mermaid = await ($tw.mermaidReady || runtime.ensureReady());
    const domNode = this.domNodes[0];
    domNode.className = 'mermaid-container';
    const mermaidText = domNode.textContent;

    try {
      await mermaid.parse(mermaidText, {
        suppressErrors: false,
      });

      renderCount += 1;
      const mermaidId = 'mermaid_' + Date.now() + '_' + renderCount;
      const { svg } = await mermaid.render(mermaidId, mermaidText);

      domNode.children[0].outerHTML = svg;
      createDownloadBtn(domNode, svg);
    } catch (e) {
      const message = e.shortMessage || e.message || String(e);
      if (domNode.children[0]) {
        domNode.children[0].textContent = message;
        domNode.children[0].style.color = 'red';
      }
    }
  };
};
