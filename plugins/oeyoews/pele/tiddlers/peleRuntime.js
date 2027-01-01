/*\
title: $:/plugins/oeyoews/pele/peleRuntime.js
type: application/javascript
module-type: library

\*/

const CONFLICT_PLUGINS = [
  '$:/plugins/oeyoews/mermaid',
  '$:/plugins/oeyoews/mermaid-full',
];

function loadPele() {
  const loaded = require('./pele.js');
  return loaded.default || loaded;
}

function getConflictingPlugins() {
  return CONFLICT_PLUGINS.filter((title) => $tw.wiki.tiddlerExists(title));
}

function hasConflict() {
  return getConflictingPlugins().length > 0;
}

function getPele() {
  if (!$tw.pele) {
    $tw.pele = loadPele();
  }
  return $tw.pele;
}

module.exports = {
  CONFLICT_PLUGINS,
  getConflictingPlugins,
  hasConflict,
  getPele,
};
