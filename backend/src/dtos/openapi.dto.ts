export type { OpenApiDocumentDto } from '~/types/api';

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
