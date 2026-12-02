import { Router } from 'express';
import { container } from 'tsyringe';

import { UserLocalityController } from '~/controllers/user-locality.controller';
import { updateUserLocalitiesDto } from '~/dtos/user-locality.dto';
import { requireAuthentication } from '~/middlewares/auth.middleware';
import { createValidator } from '~/middlewares/validator.middleware';

const userLocalityController = container.resolve(UserLocalityController);
const validateUserLocalities = createValidator(updateUserLocalitiesDto);

export const userRouter = Router();

userRouter.put(
  '/users/me/localities',
  requireAuthentication,
  validateUserLocalities,
  userLocalityController.replace.bind(userLocalityController),
);
