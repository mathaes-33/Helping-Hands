
export enum TimeSlot {
  Morning = 'Morning (9am - 12pm)',
  Afternoon = 'Afternoon (1pm - 5pm)',
  Evening = 'Evening (6pm - 8pm)',
}

export interface DeliveryRequest {
  customerName: string;
  customerAddress: string;
  customerPhone: string;
  customerEmail?: string;
  deliveryDate: string;
  deliveryTimeSlot: TimeSlot;
  deliveryNeeds: string;
  specialInstructions?: string;
}
