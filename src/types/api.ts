import type {
  AnalyticsSnapshot,
  AppNotification,
  AuthUser,
  DeliveryStatus,
  InventoryItem,
  MedicineRequest,
  NearbyPharmacy,
  PharmacyProfile,
} from "@/types/models";

export interface ApiResponse<T> {
  data: T;
  message: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignupPayload {
  pharmacyName: string;
  email: string;
  password: string;
  licenseNumber: string;
  city: string;
}

export type LoginResponse = ApiResponse<AuthUser>;
export type SignupResponse = ApiResponse<AuthUser>;
export type InventoryResponse = ApiResponse<InventoryItem[]>;
export type RequestListResponse = ApiResponse<MedicineRequest[]>;
export type NearbyPharmaciesResponse = ApiResponse<NearbyPharmacy[]>;
export type NotificationsResponse = ApiResponse<AppNotification[]>;
export type DeliveryResponse = ApiResponse<DeliveryStatus>;
export type ProfileResponse = ApiResponse<PharmacyProfile>;
export type AnalyticsResponse = ApiResponse<AnalyticsSnapshot>;
