/**
 * Standard API error payload.
 *
 * @public
 */
type ErrorMetadata = {
  /** HTTP status code associated with the failure. */
  status: number;
  /** Validation details when an input validator rejects the request. */
  issues: Record<string, unknown>[];
};

export type ErrorResponseDto = {
  /** Human-readable error description. */
  message: string;
} & Partial<ErrorMetadata>;

/**
 * Liveness report returned by the health endpoint.
 *
 * @public
 */
export type HealthReport = {
  /** Current API liveness status. */
  status: 'ok';
};

/**
 * Minimal shape of the generated OpenAPI document.
 *
 * @public
 */
export type OpenApiDocumentDto = {
  /** OpenAPI specification version. */
  openapi: string;
  /** API metadata such as title and version. */
  info: Record<string, unknown>;
  /** Operations grouped by route path. */
  paths: Record<string, unknown>;
};
