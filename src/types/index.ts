export interface WC {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  rating: number;
  image?: string;
  description?: string;
  createdAt: Date;
}

export interface Comment {
  id: string;
  wcId: string;
  text: string;
  rating: number;
  createdAt: Date;
  author: string;
}

export interface Location {
  latitude: number;
  longitude: number;
}

export type RootStackParamList = {
  Map: undefined;
  AddWC: undefined;
  WCDetails: { wcId: string };
  Comments: { wcId: string };
};