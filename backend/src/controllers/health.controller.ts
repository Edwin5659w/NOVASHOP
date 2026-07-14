import type { Request, Response, NextFunction } from 'express';
import { HealthService } from '@/services/health.service';
import { sendSuccess } from '@/utils/api-response';

export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  public getHealth = async (
    _req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<Response | void> => {
    try {
      const status = await this.healthService.getStatus();
      return sendSuccess(res, status, 'Service health status');
    } catch (error) {
      return next(error);
    }
  };
}
