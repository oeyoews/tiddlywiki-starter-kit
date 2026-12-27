/*\
title: $:/plugins/oeyoews/mermaid-full/startup.js
type: application/javascript
module-type: startup

\*/

exports.platforms = ['browser'];
exports.name = 'mermaid-full-startup';
exports.after = ['mermaid-startup'];
exports.synchronous = true;

exports.startup = function () {
  const runtime = require('$:/plugins/oeyoews/mermaid/mermaidRuntime.js');
  const loaded = require('./diagrams.js');
  const diagrams = loaded.default || loaded;

  const baseReady = runtime.ensureReady();
  $tw.mermaidReady = Promise.resolve(baseReady).then(() =>
    runtime.registerPlugins(diagrams),
  );
};
