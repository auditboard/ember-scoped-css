export interface ScopedCSSOptions {
  /**
   * Wrap your CSS in a `@layer` with this given name.
   */
  layerName?: string;
}

export interface AdditionalRootsOptions {
  /**
   * Process additional directories, for example pods or directories from other
   * packages in a monorepo.
   */
  additionalRoots?: string[];
}

export interface TemplateOptions
  extends ScopedCSSOptions,
    AdditionalRootsOptions {}
