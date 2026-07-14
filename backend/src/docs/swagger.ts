import swaggerJsdoc from 'swagger-jsdoc';
import type { Express } from 'express';
import swaggerUi from 'swagger-ui-express';
import { appConfig, swaggerConfig } from '@/config';

const swaggerDefinition = {
  openapi: '3.0.3',
  info: {
    title: 'NovaShop API',
    version: '1.0.0',
    description:
      'API empresarial de NovaShop — plataforma de comercio electrónico con Clean Architecture.',
    contact: {
      name: 'NovaShop Engineering',
      email: 'engineering@novashop.com',
    },
    license: {
      name: 'UNLICENSED',
    },
  },
  servers: [
    {
      url: `${appConfig.url}${appConfig.apiPrefix}`,
      description: `${appConfig.env} server`,
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
    schemas: {
      ApiResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean' },
          message: { type: 'string' },
          data: { nullable: true },
          errors: {
            type: 'array',
            nullable: true,
            items: {
              type: 'object',
              properties: {
                field: { type: 'string' },
                code: { type: 'string' },
                message: { type: 'string' },
              },
            },
          },
          timestamp: { type: 'string', format: 'date-time' },
        },
        required: ['success', 'message', 'data', 'errors', 'timestamp'],
      },
      PaginationMeta: {
        type: 'object',
        properties: {
          page: { type: 'integer' },
          limit: { type: 'integer' },
          total: { type: 'integer' },
          totalPages: { type: 'integer' },
          hasNextPage: { type: 'boolean' },
          hasPreviousPage: { type: 'boolean' },
        },
      },
    },
    parameters: {
      PageParam: {
        name: 'page',
        in: 'query',
        schema: { type: 'integer', minimum: 1, default: 1 },
        description: 'Número de página',
      },
      LimitParam: {
        name: 'limit',
        in: 'query',
        schema: { type: 'integer', minimum: 1, maximum: 100, default: 20 },
        description: 'Elementos por página',
      },
      SortParam: {
        name: 'sort',
        in: 'query',
        schema: { type: 'string', default: 'createdAt' },
        description: 'Campo de ordenamiento',
      },
      OrderParam: {
        name: 'order',
        in: 'query',
        schema: { type: 'string', enum: ['asc', 'desc'], default: 'desc' },
        description: 'Dirección de ordenamiento',
      },
      SearchParam: {
        name: 'search',
        in: 'query',
        schema: { type: 'string' },
        description: 'Término de búsqueda',
      },
    },
  },
  tags: [
    {
      name: 'Health',
      description: 'Estado del servicio y dependencias',
    },
  ],
};

const options: swaggerJsdoc.Options = {
  definition: swaggerDefinition,
  apis: ['./src/routes/**/*.ts', './src/docs/**/*.ts', './dist/routes/**/*.js'],
};

export const swaggerSpec = swaggerJsdoc(options);

export function setupSwagger(app: Express): void {
  if (!swaggerConfig.enabled) {
    return;
  }

  app.use(
    swaggerConfig.path,
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec, {
      explorer: true,
      customSiteTitle: 'NovaShop API Docs',
    }),
  );
}
