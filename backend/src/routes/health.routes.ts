import { Router } from 'express';
import { HealthController } from '@/controllers/health.controller';
import { HealthService } from '@/services/health.service';

/**
 * @openapi
 * /health:
 *   get:
 *     tags:
 *       - Health
 *     summary: Health check del servicio
 *     description: Verifica el estado de la API y de dependencias (PostgreSQL, Redis).
 *     responses:
 *       200:
 *         description: Estado del servicio obtenido correctamente
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         status:
 *                           type: string
 *                           enum: [ok, degraded, down]
 *                         service:
 *                           type: string
 *                         uptime:
 *                           type: number
 *                         timestamp:
 *                           type: string
 *                           format: date-time
 *                         checks:
 *                           type: object
 *                           properties:
 *                             database:
 *                               type: string
 *                               enum: [up, down, unknown]
 *                             redis:
 *                               type: string
 *                               enum: [up, down, unknown]
 *             examples:
 *               healthy:
 *                 value:
 *                   success: true
 *                   message: Service health status
 *                   data:
 *                     status: ok
 *                     service: NovaShop
 *                     uptime: 120.5
 *                     timestamp: "2026-07-13T21:00:00.000Z"
 *                     checks:
 *                       database: up
 *                       redis: up
 *                   errors: null
 *                   timestamp: "2026-07-13T21:00:00.000Z"
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiResponse'
 */
const healthRouter = Router();
const healthController = new HealthController(new HealthService());

healthRouter.get('/', healthController.getHealth);

export { healthRouter };
