import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';

export const validateRequest = (schema: Joi.ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const { error, value } = schema.validate(
      { ...req.body, ...req.query, ...req.params },
      {
        abortEarly: false,
        stripUnknown: true,
      }
    );

    if (error) {
      const messages = error.details.map((detail) => ({
        field: detail.path.join('.'),
        message: detail.message,
      }));

      res.status(400).json({
        success: false,
        statusCode: 400,
        message: 'Validation error',
        data: { errors: messages },
      });
      return;
    }

    req.body = value;
    next();
  };
};
