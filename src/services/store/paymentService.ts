import {api} from "../api.ts";

/**
 * Service for handling payments
 */
export const PaymentApi = {
    /** Creates a payment session for checkout */
    createPaymentSession: async (basketId: string): Promise<{ url: string }> => {
        const res = await api.post(`/api/payments/${basketId}/session`);
        return res.data;
    }
};