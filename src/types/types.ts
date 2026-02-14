export interface User {
  id: number;
  name: string;
  email: string;
  userstatus_id?: number;
  usertype_id?: number;
}

export interface Simulation {
  id: number;
  name: string;
  user_id: number;
  simulationstatus_id?: number;
}

export interface Parameter {
  name: string;
  value: string | number;
}

export interface Result {
  name: string;
  value: string | number;
}
