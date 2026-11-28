import type { Plugin } from 'vite';

import type { ScopedCSSOptions } from './options.cjs';

export type { ScopedCSSOptions };

/**
 * The Vite plugins that scope co-located CSS files and `<style scoped>` elements.
 */
export declare function scopedCSS(options?: ScopedCSSOptions): Plugin[];
