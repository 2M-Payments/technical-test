import { Compilation, sources } from '@rspack/core';
import swaggerJsdoc from 'swagger-jsdoc';
import path from 'node:path';

export class SwaggerPlugin {
  apply(compiler) {
    compiler.hooks.thisCompilation.tap('SwaggerPlugin', (compilation) => {
      compilation.contextDependencies.add(
        path.resolve(compiler.context, 'src'),
      );

      compilation.hooks.processAssets.tap(
        {
          name: 'SwaggerPlugin',
          stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL,
        },
        () => {
          const document = swaggerJsdoc({
            definition: {
              openapi: '3.0.3',
              info: {
                title: 'Technical Test API',
                version: '1.0.0',
              },
              components: {
                securitySchemes: {
                  cookieAuth: {
                    type: 'apiKey',
                    in: 'cookie',
                    name: 'session_token',
                  },
                },
              },
            },
            apis: ['src/**/*.ts'],
          });

          compilation.emitAsset(
            'swagger.json',
            new sources.RawSource(JSON.stringify(document, null, 2)),
          );
        },
      );
    });
  }
}
