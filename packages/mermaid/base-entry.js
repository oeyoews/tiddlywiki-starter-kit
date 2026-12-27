import mermaid from '@mermaid-js/mermaid-base';
import { flowchart } from '@mermaid-js/diagram-flowchart';
import { info } from '@mermaid-js/diagram-info';
import { pie } from '@mermaid-js/diagram-pie';
import { sequence } from '@mermaid-js/diagram-sequence';
import { state } from '@mermaid-js/diagram-state';

mermaid.ready = mermaid.registerPlugins([
  flowchart,
  state,
  pie,
  info,
  sequence,
]);

export default mermaid;
