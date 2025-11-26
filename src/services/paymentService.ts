import {api} from "./api.ts";

export const PaymentApi = {
    createPaymentSession: async (basketId: string): Promise<{ url: string }> => {
        const res = await api.post(`/api/payments/${basketId}/session`);
        return res.data;
    }
};