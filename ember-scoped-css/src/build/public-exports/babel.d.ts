import type {
  AdditionalRootsOptions,
  ScopedCSSOptions,
  TemplateOptions,
} from './options.cjs';

export type { AdditionalRootsOptions, ScopedCSSOptions, TemplateOptions };

export interface TemplateTransform {
  (env: any): { name: string; visitor: object };
}

export interface ScopedCSSBabelPlugin {
  (
    api: unknown,
    options?: AdditionalRootsOptions,
    workingDirectory?: string,
  ): { visitor: object };
}

export declare const scopedCSS: ((
  options?: AdditionalRootsOptions,
) => ScopedCSSBabelPlugin) & {
  /**
   * The template transform, for the `transforms` option of
   * `babel-plugin-ember-template-compilation`.
   */
  template: (options: TemplateOptions) => TemplateTransform;
};
