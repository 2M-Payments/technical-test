import { Router } from 'express';
import { container } from 'tsyringe';

import { UserLocalityController } from '~/controllers/user-locality.controller';
import { userLocalityIdsDto } from '~/dtos/user-locality.dto';
import { requireAuthentication } from '~/middlewares/auth.middleware';
import { createValidator } from '~/middlewares/validator.middleware';

const userLocalityController = container.resolve(UserLocalityController);
const validateUserLocalityIds = createValidator(userLocalityIdsDto);

export const userRouter = Router();

userRouter.get(
  '/users/me/localities',
  requireAuthentication,
  userLocalityController.findAll.bind(userLocalityController),
);
userRouter.post(
  '/users/me/localities',
  requireAuthentication,
  validateUserLocalityIds,
  userLocalityController.add.bind(userLocalityController),
);
userRouter.delete(
  '/users/me/localities',
  requireAuthentication,
  validateUserLocalityIds,
  userLocalityController.remove.bind(userLocalityController),
);
