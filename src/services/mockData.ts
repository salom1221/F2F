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

export const mockUser: AuthUser = {
  id: "user-1",
  pharmacyId: "pharm-001",
  pharmacyName: "Addis Care Pharmacy",
  email: "admin@f2f.local",
  token: "demo-token",
  role: "pharmacy_admin",
};

export const mockProfile: PharmacyProfile = {
  id: "pharm-001",
  name: "Addis Care Pharmacy",
  city: "Addis Ababa",
  address: "Bole Medhanialem, Addis Ababa",
  phone: "+251 911 000 111",
  email: "admin@f2f.local",
  licenseNumber: "ETH-PH-4457",
  verificationStatus: "verified",
  deliveryPartner: "Swift Dispatch",
};

export const mockInventory: InventoryItem[] = [
  {
    id: "inv-1",
    medicineName: "Amoxicillin 500mg",
    sku: "AMX-500",
    category: "Antibiotic",
    quantity: 58,
    unit: "boxes",
    reorderThreshold: 25,
    expiryDate: "2026-11-08",
    lastUpdated: "2026-03-25T07:15:00.000Z",
  },
  {
    id: "inv-2",
    medicineName: "Paracetamol 1g",
    sku: "PARA-1G",
    category: "Analgesic",
    quantity: 134,
    unit: "packs",
    reorderThreshold: 60,
    expiryDate: "2027-01-16",
    lastUpdated: "2026-03-25T08:30:00.000Z",
  },
  {
    id: "inv-3",
    medicineName: "Insulin Glargine",
    sku: "INS-GLA",
    category: "Chronic Care",
    quantity: 12,
    unit: "vials",
    reorderThreshold: 20,
    expiryDate: "2026-06-10",
    lastUpdated: "2026-03-24T16:45:00.000Z",
  },
];

export const mockNearbyPharmacies: NearbyPharmacy[] = [
  {
    id: "np-1",
    name: "Mercy Community Pharmacy",
    distanceKm: 1.4,
    etaMinutes: 12,
    availableMedicines: ["Insulin Glargine", "Ceftriaxone 1g"],
  },
  {
    id: "np-2",
    name: "MedLink Pharmacy",
    distanceKm: 2.1,
    etaMinutes: 18,
    availableMedicines: ["Amoxicillin 500mg", "Salbutamol Inhaler"],
  },
  {
    id: "np-3",
    name: "Bole Health Pharmacy",
    distanceKm: 3.8,
    etaMinutes: 27,
    availableMedicines: ["Paracetamol 1g", "Azithromycin 250mg"],
  },
];

export const mockRequests: MedicineRequest[] = [
  {
    id: "req-1024",
    medicineName: "Insulin Glargine",
    quantity: 4,
    unit: "vials",
    originPharmacy: "Mercy Community Pharmacy",
    destinationPharmacy: "Addis Care Pharmacy",
    requestedAt: "2026-03-25T09:10:00.000Z",
    status: "pending",
    note: "Urgent diabetes refill request",
    price: 185,
    distanceKm: 1.4,
  },
  {
    id: "req-1025",
    medicineName: "Paracetamol 1g",
    quantity: 20,
    unit: "packs",
    originPharmacy: "Addis Care Pharmacy",
    destinationPharmacy: "Bole Health Pharmacy",
    requestedAt: "2026-03-25T08:40:00.000Z",
    status: "in_transit",
    note: "High fever stock top-up",
    price: 72,
    distanceKm: 3.8,
  },
  {
    id: "req-1026",
    medicineName: "Amoxicillin 500mg",
    quantity: 10,
    unit: "boxes",
    originPharmacy: "MedLink Pharmacy",
    destinationPharmacy: "Addis Care Pharmacy",
    requestedAt: "2026-03-24T18:20:00.000Z",
    status: "accepted",
    price: 110,
    distanceKm: 2.1,
  },
];

export const mockNotifications: AppNotification[] = [
  {
    id: "ntf-1",
    type: "request",
    title: "New request received",
    message: "Mercy Community Pharmacy requested 4 vials of Insulin Glargine.",
    createdAt: "2026-03-25T09:11:00.000Z",
    read: false,
  },
  {
    id: "ntf-2",
    type: "delivery",
    title: "Courier en route",
    message: "Swift Dispatch picked up Paracetamol 1g for request req-1025.",
    createdAt: "2026-03-25T09:00:00.000Z",
    read: false,
  },
];

export const mockDelivery: DeliveryStatus = {
  requestId: "req-1025",
  courier: "Swift Dispatch",
  trackingCode: "SWFT-20484",
  currentStatus: "en_route",
  etaMinutes: 16,
  events: [
    {
      id: "event-1",
      timestamp: "2026-03-25T08:42:00.000Z",
      label: "Accepted",
      detail: "Destination pharmacy accepted the request.",
    },
    {
      id: "event-2",
      timestamp: "2026-03-25T08:55:00.000Z",
      label: "Picked up",
      detail: "Courier collected the medicine package.",
    },
    {
      id: "event-3",
      timestamp: "2026-03-25T09:14:00.000Z",
      label: "En route",
      detail: "Courier is heading to Bole Health Pharmacy.",
    },
  ],
};

export const mockAnalytics: AnalyticsSnapshot = {
  topDemandMedicines: [
    { label: "Insulin Glargine", value: 42 },
    { label: "Paracetamol 1g", value: 36 },
    { label: "Amoxicillin 500mg", value: 24 },
    { label: "Salbutamol Inhaler", value: 18 },
  ],
  weeklyFulfillmentRate: 91,
  outgoingRequests: 38,
  incomingRequests: 27,
  stockRiskItems: 5,
};
