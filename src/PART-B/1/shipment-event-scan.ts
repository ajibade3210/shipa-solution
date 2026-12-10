/**
 * SHIPMENT STATUS TRACKER
 *
 * Goal:
 * Given a list of shipment events, find the latest status
 * for each shipment.
 *
 * We use a Map to keep track of the latest event per shipment.
 */
import { events } from "../../../helper/dummy-data.ts";

export interface ShipmentEvent {
  eventId: string;
  shipmentId: string;
  status: string;
  timestamp: string;
}

function getLatestShipmentStatuses(events: ShipmentEvent[]): ShipmentEvent[] {
  const latestShipments = new Map<string, ShipmentEvent>();

  for (const event of events) {
    const existingEvent = latestShipments.get(event.shipmentId);

    if (!existingEvent) {
      latestShipments.set(event.shipmentId, event);
      continue;
    }

    if (
      new Date(event.timestamp).getTime() >
      new Date(existingEvent.timestamp).getTime()
    ) {
      latestShipments.set(event.shipmentId, event);
    }
  }

  return Array.from(latestShipments.values());
}

const result = getLatestShipmentStatuses(events);

console.log(
  result.map((shipment) => `${shipment.shipmentId} is ${shipment.status}`).join(", "),
);
