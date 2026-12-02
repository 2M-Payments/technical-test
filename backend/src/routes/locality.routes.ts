import { Router } from 'express';
import { container } from 'tsyringe';

import { LocalityController } from '~/controllers/locality.controller';
import {
  createLocalityDto,
  localityParamsDto,
  updateLocalityDto,
} from '~/dtos/locality.dto';
import { requireAuthentication } from '~/middlewares/auth.middleware';
import { createValidator } from '~/middlewares/validator.middleware';

const localityController = container.resolve(LocalityController);
const validateCreateLocality = createValidator(createLocalityDto);
const validateLocalityParams = createValidator(localityParamsDto, 'params');
const validateUpdateLocality = createValidator(updateLocalityDto);

export const localityRouter = Router();

localityRouter.get(
  '/localities',
  requireAuthentication,
  localityController.findAll.bind(localityController),
);
localityRouter.post(
  '/localities',
  requireAuthentication,
  validateCreateLocality,
  localityController.create.bind(localityController),
);
localityRouter.get(
  '/localities/:id',
  requireAuthentication,
  validateLocalityParams,
  localityController.findById.bind(localityController),
);
localityRouter.patch(
  '/localities/:id',
  requireAuthentication,
  validateLocalityParams,
  validateUpdateLocality,
  localityController.update.bind(localityController),
);
localityRouter.delete(
  '/localities/:id',
  requireAuthentication,
  validateLocalityParams,
  localityController.remove.bind(localityController),
);
