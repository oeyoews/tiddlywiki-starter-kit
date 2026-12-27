/*\
title: $:/plugins/oeyoews/mermaid/mermaidRuntime.js
type: application/javascript
module-type: library

\*/

const options = require('./mermaidDefaultConfig.js');

let readyPromise;

function loadMermaid() {
  const loaded = require('./mermaid.js');
  return loaded.default || loaded;
}

function getReadyMermaid() {
  if (!readyPromise) {
    const mermaid = loadMermaid();
    mermaid.initialize(options);
    readyPromise = Promise.resolve(mermaid.ready).then(() => mermaid);
  }
  return readyPromise;
}

function ensureReady() {
  if (!$tw.mermaidReady) {
    $tw.mermaidReady = getReadyMermaid();
  }
  return $tw.mermaidReady;
}

async function registerPlugins(plugins) {
  const mermaid = await getReadyMermaid();
  await mermaid.registerPlugins(plugins);
  return mermaid;
}

module.exports = {
  getReadyMermaid,
  ensureReady,
  registerPlugins,
};
