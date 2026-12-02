import type {
  CustomRequestType,
  Measurements,
} from "./custom-request.types";

export type UsageCondition =
  | "FOOD_CONTACT"
  | "WATER_HUMIDITY"
  | "PRESSURE"
  | "HEAT";

export type MaterialPreference =
  | "NO_PREFERENCE"
  | "PLA"
  | "PETG"
  | "ABS"
  | "TPU"
  | "RESIN"
  | "OTHER";

export interface FlowMeasurements extends Measurements {
  mountingPointsDistanceMm?: number;
}

export interface CustomRequestFlowValues {
  type: CustomRequestType;

  title: string;
  description: string;
  quantity: number;
  photos: File[];

  deviceBrand?: string;
  deviceModel?: string;

  measurements: FlowMeasurements;
  needsMeasurementHelp: boolean;

  usageContext: string;
  usageConditions: UsageCondition[];

  materialPreference: MaterialPreference;
  materialOther?: string;
  colorPreference?: string;

  sourceRequestId?: string;
}