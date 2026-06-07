export interface VehicleAttributes {
  bearing: number | null;
  carriages: any[];
  current_status: string;
  current_stop_sequence: number | null;
  direction_id: number | null;
  label: string;
  latitude: number;
  longitude: number;
  occupancy_status: string | null;
  revenue: string;
  speed: number | null;
  updated_at: string;
}

export interface RelationshipData {
  data: {
    id: string;
    type: string;
  } | null;
}

export interface VehicleRelationships {
  route: RelationshipData;
  stop: RelationshipData;
  trip: RelationshipData;
}

export interface Vehicle {
  attributes: VehicleAttributes;
  id: string;
  links: {
    self: string;
  };
  relationships: VehicleRelationships;
  type: 'vehicle';
}

export interface PaginationLinks {
  first?: string;
  last?: string;
  next?: string;
  prev?: string;
}

export interface VehiclesResponse {
  data: Vehicle[];
  jsonapi: {
    version: string;
  };
  links: PaginationLinks;
}
