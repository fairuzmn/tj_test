export interface RouteAttributes {
  color: string;
  description: string;
  direction_destinations: string[];
  direction_names: string[];
  fare_class: string;
  long_name: string;
  short_name: string;
  text_color: string;
  type: number;
}

export interface Route {
  id: string;
  type: 'route';
  attributes: RouteAttributes;
}

export interface PaginationLinks {
  first?: string;
  last?: string;
  next?: string;
  prev?: string;
}

export interface RoutesResponse {
  data: Route[];
  jsonapi: {
    version: string;
  };
  links: PaginationLinks;
}
