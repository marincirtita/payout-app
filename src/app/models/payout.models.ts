export interface Partner {
  id: string;
  name: string;
  email: string;
  approvedBalance: number;
}

export interface PayoutRequest {
  partnerId: string;
  amount: number;
  currency: 'EUR' | 'GBP' | 'USD';
  method: 'bank' | 'paypal';
  iban?: string;
  paypalEmail?: string;
}

export interface Payout extends PayoutRequest {
  id: number;
  status: 'pending' | 'approved' | 'paid' | 'cancelled';
  createdAt: string;
}
