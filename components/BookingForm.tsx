
import React, { useState, useCallback } from 'react';
import { DeliveryRequest, TimeSlot } from '../types';
import { TIME_SLOTS } from '../constants';
import { submitDeliveryRequest } from '../services/deliveryService';
import { generateFriendlyConfirmation } from '../services/geminiService';
import InputField from './InputField';
import TextAreaField from './TextAreaField';
import TimeSlotSelector from './TimeSlotSelector';
import { UserIcon, MapPinIcon, PhoneIcon, EnvelopeIcon, CalendarIcon, SparklesIcon, XCircleIcon, CheckCircleIcon } from './IconComponents';

const INITIAL_FORM_STATE: DeliveryRequest = {
  customerName: '',
  customerAddress: '',
  customerPhone: '',
  customerEmail: '',
  deliveryDate: '',
  deliveryTimeSlot: TimeSlot.Morning,
  deliveryNeeds: '',
  specialInstructions: '',
};

type FormErrors = Partial<Record<keyof DeliveryRequest, string>>;


const BookingForm: React.FC = () => {
  const [formState, setFormState] = useState<DeliveryRequest>(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [apiError, setApiError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const validate = useCallback((fieldValues: DeliveryRequest = formState): boolean => {
    const tempErrors: FormErrors = {};
    
    if (!fieldValues.customerName.trim()) tempErrors.customerName = "Full Name is required.";
    if (!fieldValues.customerAddress.trim()) tempErrors.customerAddress = "Full Address is required.";
    
    if (!fieldValues.customerPhone.trim()) {
      tempErrors.customerPhone = "Phone Number is required.";
    } else if (!/^\(\d{3}\) \d{3}-\d{4}$/.test(fieldValues.customerPhone)) {
      tempErrors.customerPhone = "Please enter a valid 10-digit phone number.";
    }

    if (fieldValues.customerEmail && !/\S+@\S+\.\S+/.test(fieldValues.customerEmail)) {
      tempErrors.customerEmail = "Please enter a valid email address.";
    }

    if (!fieldValues.deliveryDate) {
      tempErrors.deliveryDate = "Please select a delivery date.";
    } else if (new Date(fieldValues.deliveryDate).setHours(0,0,0,0) < new Date().setHours(0,0,0,0)) {
        tempErrors.deliveryDate = "Delivery date cannot be in the past.";
    }

    if (!fieldValues.deliveryNeeds.trim()) tempErrors.deliveryNeeds = "Please tell us what you need delivered.";
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  }, [formState]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    let { name, value } = e.target;

    if (name === 'customerPhone') {
      const onlyNums = value.replace(/\D/g, '');
      if (onlyNums.length <= 3) {
        value = onlyNums.length > 0 ? `(${onlyNums}` : '';
      } else if (onlyNums.length <= 6) {
        value = `(${onlyNums.slice(0, 3)}) ${onlyNums.slice(3)}`;
      } else {
        value = `(${onlyNums.slice(0, 3)}) ${onlyNums.slice(3, 6)}-${onlyNums.slice(6, 10)}`;
      }
    }
    setFormState(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    validate({ ...formState, [e.target.name]: e.target.value });
  };
  
  const handleTimeSlotSelect = useCallback((slot: TimeSlot) => {
    setFormState(prev => ({ ...prev, deliveryTimeSlot: slot }));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus('idle');
    setApiError(null);

    if (!validate()) return;
    
    setSubmitting(true);
    try {
      await submitDeliveryRequest(formState);
      const confirmation = await generateFriendlyConfirmation(formState.customerName, formState.deliveryNeeds, formState.deliveryTimeSlot);
      setSuccessMessage(confirmation);
      setSubmitStatus('success');
      setFormState(INITIAL_FORM_STATE);
      setErrors({});
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setApiError(`Failed to submit request. ${errorMessage}`);
      setSubmitStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="booking-form" className="py-16 md:py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Book Your Delivery</h2>
          <p className="text-lg text-slate-600">Fill out the form below and we'll be in touch soon!</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6" noValidate aria-busy={submitting}>
          <div className="grid md:grid-cols-2 gap-x-6 gap-y-8">
            <InputField label="Full Name" name="customerName" value={formState.customerName} onChange={handleChange} onBlur={handleBlur} error={errors.customerName} placeholder="e.g., Jane Doe" required Icon={UserIcon} />
            <InputField label="Full Address" name="customerAddress" value={formState.customerAddress} onChange={handleChange} onBlur={handleBlur} error={errors.customerAddress} placeholder="e.g., 123 Main St, Hanover, ON" required Icon={MapPinIcon} />
            <InputField label="Phone Number" name="customerPhone" type="tel" value={formState.customerPhone} onChange={handleChange} onBlur={handleBlur} error={errors.customerPhone} placeholder="(555) 123-4567" required Icon={PhoneIcon} />
            <InputField label="Email Address (Optional)" name="customerEmail" type="email" value={formState.customerEmail} onChange={handleChange} onBlur={handleBlur} error={errors.customerEmail} placeholder="For confirmation messages" Icon={EnvelopeIcon} />
          </div>

          <div className="grid md:grid-cols-2 gap-x-6 gap-y-8 items-start">
            <InputField label="Preferred Delivery Date" name="deliveryDate" type="date" value={formState.deliveryDate} onChange={handleChange} onBlur={handleBlur} error={errors.deliveryDate} required Icon={CalendarIcon} min={new Date().toISOString().split('T')[0]}/>
            <TimeSlotSelector selectedTimeSlot={formState.deliveryTimeSlot} onSelectTimeSlot={handleTimeSlotSelect} />
          </div>
          
          <TextAreaField label="Delivery Needs" name="deliveryNeeds" value={formState.deliveryNeeds} onChange={handleChange} onBlur={handleBlur} error={errors.deliveryNeeds} placeholder="Please list what you need. e.g., 'Groceries from FreshCo', 'Prescription from Rexall', etc." required rows={5} />
          <TextAreaField label="Special Instructions (Optional)" name="specialInstructions" value={formState.specialInstructions} onChange={handleChange} placeholder="e.g., 'Please knock loudly', 'Leave items at the back door', 'No substitutions for milk'." rows={3} />
          
          <div className="text-center pt-4">
            <button type="submit" disabled={submitting} className="w-full md:w-auto bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-400 disabled:cursor-not-allowed text-white font-bold py-4 px-12 rounded-full text-lg transition-all transform hover:scale-105 shadow-lg flex items-center justify-center mx-auto">
              {submitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Submitting...
                </>
              ) : 'Submit Delivery Request'}
            </button>
          </div>
        </form>

        {submitStatus === 'error' && apiError && (
          <div role="alert" aria-live="assertive" className="mt-8 p-4 bg-red-100 border border-red-300 text-red-800 rounded-lg flex items-center animate-fade-in">
             <XCircleIcon className="h-6 w-6 mr-3 flex-shrink-0"/>
            <p>{apiError}</p>
          </div>
        )}

        {submitStatus === 'success' && successMessage && (
          <div role="alert" aria-live="assertive" className="mt-8 p-4 bg-green-100 border border-green-300 text-green-800 rounded-lg animate-fade-in">
            <div className="flex items-center mb-2">
                <CheckCircleIcon className="h-6 w-6 mr-3"/>
                <h3 className="font-bold text-lg">Request Sent!</h3>
            </div>
            <p className="flex items-start"><SparklesIcon className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0 text-emerald-600"/>{successMessage}</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default BookingForm;
