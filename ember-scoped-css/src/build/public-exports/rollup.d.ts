import type { Plugin } from 'rollup';

import type { ScopedCSSOptions } from './options.cjs';

export type { ScopedCSSOptions };

/**
 * The Rollup plugins that scope co-located CSS files and `<style scoped>` elements.
 */
export declare function scopedCSS(options?: ScopedCSSOptions): Plugin[];
