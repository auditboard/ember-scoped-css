import { scopedCSS as babel } from 'ember-scoped-css/babel';
import { scopedCSS as rollup } from 'ember-scoped-css/rollup';
import { scopedCSS as vite } from 'ember-scoped-css/vite';

import type { Plugin as RollupPlugin } from 'rollup';
import type { PluginOption } from 'vite';

export const vitePlugins: PluginOption[] = [vite(), vite({ layerName: 'app' })];
export const rollupPlugins: RollupPlugin[] = [
  ...rollup(),
  ...rollup({ layerName: 'app' }),
];
export const babelPlugins = [babel(), babel({ additionalRoots: ['pods'] })];
export const templateTransforms = [
  babel.template({}),
  babel.template({ layerName: 'app', additionalRoots: ['pods'] }),
];

// @ts-expect-error unknown option
vite({ layerNam: 'app' });
// @ts-expect-error layerName is a string
rollup({ layerName: 1 });
// @ts-expect-error additionalRoots is a list of strings
babel.template({ additionalRoots: 'pods' });
