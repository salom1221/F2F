export type UserRole = "pharmacy_admin" | "inventory_manager" | "dispatcher";

export interface PharmacyProfile {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  licenseNumber: string;
  verificationStatus: "verified" | "pending" | "needs_review";
  deliveryPartner: string;
}

export interface AuthUser {
  id: string;
  pharmacyId: string;
  pharmacyName: string;
  email: string;
  token: string;
  role: UserRole;
}

export interface InventoryItem {
  id: string;
  medicineName: string;
  sku: string;
  category: string;
  quantity: number;
  unit: string;
  reorderThreshold: number;
  expiryDate: string;
  lastUpdated: string;
}

export interface NearbyPharmacy {
  id: string;
  name: string;
  distanceKm: number;
  etaMinutes: number;
  availableMedicines: string[];
}

export type RequestStatus =
  | "pending"
  | "accepted"
  | "declined"
  | "in_transit"
  | "delivered";

export interface MedicineRequest {
  id: string;
  medicineName: string;
  quantity: number;
  unit: string;
  originPharmacy: string;
  destinationPharmacy: string;
  requestedAt: string;
  status: RequestStatus;
  note?: string;
  price: number;
  distanceKm: number;
}

export interface DeliveryTrackingEvent {
  id: string;
  timestamp: string;
  label: string;
  detail: string;
}

export interface DeliveryStatus {
  requestId: string;
  courier: string;
  trackingCode: string;
  currentStatus: "awaiting_pickup" | "picked_up" | "en_route" | "arrived";
  etaMinutes: number;
  events: DeliveryTrackingEvent[];
}

export interface AppNotification {
  id: string;
  type: "request" | "delivery" | "inventory" | "system";
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface AnalyticsSnapshot {
  topDemandMedicines: Array<{ label: string; value: number }>;
  weeklyFulfillmentRate: number;
  outgoingRequests: number;
  incomingRequests: number;
  stockRiskItems: number;
}
