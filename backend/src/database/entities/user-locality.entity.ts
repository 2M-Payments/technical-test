import { Entity, PrimaryColumn } from 'typeorm';
import 'reflect-metadata';

@Entity({ name: 'user_localities' })
export class UserLocality {
  @PrimaryColumn({ name: 'user_id', type: 'varchar', length: 36 })
  userId: string;

  @PrimaryColumn({ name: 'locality_id', type: 'int' })
  localityId: number;
}
