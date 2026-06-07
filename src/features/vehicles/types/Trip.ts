export interface TripAttributes {
  name?: string;
  headsign?: string;
  direction_id?: number;
  block_id?: string;
  wheelchair_accessible?: number;
  bikes_allowed?: number;
}

export interface Trip {
  id: string;
  type: 'trip';
  attributes: TripAttributes;
}

export interface PaginationLinks {
  first?: string;
  last?: string;
  next?: string;
  prev?: string;
}

export interface TripsResponse {
  data: Trip[];
  jsonapi: {
    version: string;
  };
  links: PaginationLinks;
}
