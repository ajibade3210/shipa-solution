import type { ShipmentEvent } from "../src/PART-B/1/shipment-event-scan.ts";

export const events: ShipmentEvent[] = [
  {
    eventId: "e1",
    shipmentId: "S1",
    status: "picked_up",
    timestamp: "2026-12-10T09:00:00Z",
  },
  {
    eventId: "e2",
    shipmentId: "S1",
    status: "in_transit",
    timestamp: "2026-12-10T11:00:00Z",
  },
  {
    eventId: "e2",
    shipmentId: "S1",
    status: "in_transit",
    timestamp: "2026-12-10T11:00:00Z",
  },
  {
    eventId: "e3",
    shipmentId: "S2",
    status: "picked_up",
    timestamp: "2026-12-10T10:00:00Z",
  },
  {
    eventId: "e4",
    shipmentId: "S1",
    status: "delivered",
    timestamp: "2026-12-10T15:00:00Z",
  },
];
