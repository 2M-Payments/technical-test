export type Locality = {
  id: number;
  name: string;
  createdAt: string;
  updatedAt: string;
};

export type LocalityInput = {
  name: string;
};

export type UserLocalityIds = {
  localityIds: number[];
};
