import babel = require('ember-scoped-css/babel');
import rollup = require('ember-scoped-css/rollup');
import vite = require('ember-scoped-css/vite');

export const vitePlugins = vite.scopedCSS({ layerName: 'app' });
export const rollupPlugins = rollup.scopedCSS({ layerName: 'app' });
export const babelPlugin = babel.scopedCSS({ additionalRoots: ['pods'] });
export const templateTransform = babel.scopedCSS.template({});

// @ts-expect-error unknown option
vite.scopedCSS({ layerNam: 'app' });
