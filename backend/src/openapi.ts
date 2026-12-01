import swaggerJsdoc from 'swagger-jsdoc';

export const openApiDocument = swaggerJsdoc({
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'Technical Test API',
      version: '1.0.0',
    },
  },
  apis: ['src/**/*.ts'],
});
