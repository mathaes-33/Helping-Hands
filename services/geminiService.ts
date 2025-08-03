import { TimeSlot } from "../types";

// This URL is a relative path that will be rewritten by firebase.json to point to the Cloud Function.
const GENERATE_CONFIRMATION_URL = '/api/generateConfirmationMessage';

/**
 * Calls the secure backend proxy to generate a friendly confirmation message.
 * @param customerName The name of the customer.
 * @param deliveryNeeds A description of what the customer needs.
 * @param deliveryTimeSlot The selected delivery time slot.
 * @returns A promise that resolves to a personalized confirmation message.
 */
export const generateFriendlyConfirmation = async (customerName: string, deliveryNeeds: string, deliveryTimeSlot: TimeSlot): Promise<string> => {
  const fallbackMessage = `Thank you, ${customerName}! We've received your request for "${deliveryNeeds}" and will get everything sorted for you. We'll aim for your preferred ${deliveryTimeSlot.split(' ')[0].toLowerCase()} delivery slot. We appreciate you choosing Helping Hanover!`;

  try {
    const response = await fetch(GENERATE_CONFIRMATION_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ customerName, deliveryNeeds, deliveryTimeSlot }),
    });

    if (!response.ok) {
        console.error("The confirmation message service returned an error.", response.status);
        return fallbackMessage;
    }

    const data = await response.json();
    return data.confirmationMessage || fallbackMessage;

  } catch (error) {
    console.error("Failed to call the confirmation message service:", error);
    // In a production environment, you might log this error to a monitoring service.
    return fallbackMessage;
  }
};
