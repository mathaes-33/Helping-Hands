import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import { GoogleGenAI } from "@google/genai";
import * as cors from "cors";

// Initialize Firebase Admin SDK
admin.initializeApp();
const db = admin.firestore();

// Initialize CORS middleware
const corsHandler = cors({ origin: true });

// Basic validation function
const validateDeliveryRequest = (data: any): { isValid: boolean, message?: string } => {
  if (!data.customerName || typeof data.customerName !== 'string' || data.customerName.trim() === '') {
    return { isValid: false, message: 'Full Name is required.' };
  }
  if (!data.customerAddress || typeof data.customerAddress !== 'string' || data.customerAddress.trim() === '') {
    return { isValid: false, message: 'Full Address is required.' };
  }
  if (!data.customerPhone || typeof data.customerPhone !== 'string' || !/^\(\d{3}\) \d{3}-\d{4}$/.test(data.customerPhone)) {
    return { isValid: false, message: 'A valid Phone Number is required.' };
  }
   if (!data.deliveryDate || typeof data.deliveryDate !== 'string' || data.deliveryDate.trim() === '') {
    return { isValid: false, message: 'Delivery Date is required.' };
  }
   if (!data.deliveryNeeds || typeof data.deliveryNeeds !== 'string' || data.deliveryNeeds.trim() === '') {
    return { isValid: false, message: 'Delivery Needs are required.' };
  }
  return { isValid: true };
};

export const submitDeliveryRequest = functions.https.onRequest(
  (req, res) => {
    corsHandler(req, res, async () => {
      if (req.method !== "POST") {
        res.status(405).send("Method Not Allowed");
        return;
      }
      try {
        const requestData = req.body;
        
        const validation = validateDeliveryRequest(requestData);
        if (!validation.isValid) {
          res.status(400).json({ message: validation.message || 'Invalid input.' });
          return;
        }

        const newRequest = {
          ...requestData,
          createdAt: admin.firestore.FieldValue.serverTimestamp(),
          status: "pending",
        };

        const docRef = await db.collection("deliveryRequests").add(newRequest);
        res.status(201).json({ id: docRef.id, message: "Request received successfully." });

      } catch (error) {
        console.error("Error in submitDeliveryRequest:", error);
        res.status(500).json({ message: "An unexpected error occurred on the server." });
      }
    });
  }
);

export const generateConfirmationMessage = functions.https.onRequest(
  (req, res) => {
    corsHandler(req, res, async () => {
      if (req.method !== "POST") {
        res.status(405).send("Method Not Allowed");
        return;
      }
      
      const { customerName, deliveryNeeds, deliveryTimeSlot } = req.body;

      if (!customerName || !deliveryNeeds || !deliveryTimeSlot) {
          res.status(400).json({ message: "Missing required parameters for confirmation message." });
          return;
      }

      const fallbackMessage = `Thank you, ${customerName}! We've received your request for "${deliveryNeeds}" and will get everything sorted for you. We'll aim for your preferred ${deliveryTimeSlot.split(' ')[0].toLowerCase()} delivery slot. We appreciate you choosing Helping Hanover!`;
      
      const API_KEY = functions.config().gemini?.key;
      
      if (!API_KEY) {
          console.error("Gemini API Key is not set in Firebase Functions configuration.");
          res.status(200).json({ confirmationMessage: fallbackMessage });
          return;
      }

      const ai = new GoogleGenAI({ apiKey: API_KEY });
      const prompt = `You are a friendly assistant for a hyper-local delivery service called "Helping Hanover" that serves elderly residents. Your tone must be extremely warm, reassuring, and neighborly, like talking to a trusted friend. A customer named "${customerName}" just submitted a delivery request for: "${deliveryNeeds}". Their preferred delivery time is: "${deliveryTimeSlot}". Write a short (2-3 sentences), simple, and very friendly confirmation message for them. - Acknowledge their name and what they asked for. - Reassure them that you'll take good care of their request. - Confirm you've noted their time preference. - Keep sentences short and easy to read. - Absolutely no emojis or markdown.`;

      try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: { temperature: 0.7, topP: 1.0 },
        });

        const text = response.text.trim();
        res.status(200).json({ confirmationMessage: text || fallbackMessage });

      } catch (error) {
        console.error("Error calling Gemini API:", error);
        res.status(200).json({ confirmationMessage: fallbackMessage });
      }
    });
  }
);
