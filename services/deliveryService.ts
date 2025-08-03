import { DeliveryRequest } from '../types';

// This URL is a relative path that will be rewritten by firebase.json to point to the Cloud Function.
const SUBMIT_REQUEST_URL = '/api/submitDeliveryRequest';

/**
 * Submits the delivery request to the secure backend cloud function.
 * @param requestData The delivery form data.
 */
export const submitDeliveryRequest = async (requestData: DeliveryRequest): Promise<void> => {
  const response = await fetch(SUBMIT_REQUEST_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(requestData),
  });

  if (!response.ok) {
    // Try to parse the error message from the backend, otherwise use a generic one.
    const errorData = await response.json().catch(() => ({ message: 'An unknown server error occurred.' }));
    throw new Error(errorData.message || `Request failed with status: ${response.status}`);
  }
};
