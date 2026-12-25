// Pages that ship as a JS module (init/destroy). Every other page keeps its inline
// <script type="text/plain" data-ps> blocks, which the router runs through its tracker.
export const pages = {
  skills: () => import('./skills.jsx'),
}
