import { Request, Response, NextFunction } from 'express';
import { createRequestSchema } from '../validators/request.validator';
import * as requestsService from '../services/requests.service';

export async function getRequests(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const category =
      typeof req.query.category === 'string' ? req.query.category : undefined;
    const data = await requestsService.listRequests(category);
    res.json({ data });
  } catch (err) {
    next(err);
  }
}

export async function postRequest(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parsed = createRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? 'form');
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }

      res.status(400).json({
        error: 'Validation failed. Please check your input.',
        fieldErrors,
      });
      return;
    }

    const data = await requestsService.createRequest(parsed.data);
    res.status(201).json({ data });
  } catch (err) {
    next(err);
  }
}

