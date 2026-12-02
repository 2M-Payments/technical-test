export type OpenApiDocumentDto = {
  openapi: string;
  info: Record<string, unknown>;
  paths: Record<string, unknown>;
};

/**
 * @openapi
 * components:
 *   schemas:
 *     OpenApiDocument:
 *       type: object
 *       required: [openapi, info, paths]
 *       properties:
 *         openapi:
 *           type: string
 *         info:
 *           type: object
 *         paths:
 *           type: object
 */
