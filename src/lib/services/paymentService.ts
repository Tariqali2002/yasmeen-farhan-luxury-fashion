export interface PaymentIntentOptions {
  amount: number;
  currency: string;
  orderNumber: string;
  customerEmail: string;
}

export interface PaymentResult {
  success: boolean;
  transactionId: string;
  mode: 'DEMO' | 'PRODUCTION';
  message: string;
  amount: number;
  timestamp: string;
}

/**
 * Payment Service Abstraction
 * Supports zero-cost development with explicit DEMO MODE.
 * Ensures no hardcoded credentials or client-side secret exposure.
 */
class PaymentService {
  private isDemoMode(): boolean {
    return true; // Defaulting to demo mode for zero-cost environment
  }

  async createPayment(options: PaymentIntentOptions): Promise<PaymentResult> {
    // In demo mode, simulate secure tokenization and processing
    await new Promise((resolve) => setTimeout(resolve, 800));

    const mockTxId = `TXN-DEMO-${Date.now().toString(36).toUpperCase()}-${Math.floor(Math.random() * 9000 + 1000)}`;

    return {
      success: true,
      transactionId: mockTxId,
      mode: 'DEMO',
      message: 'Demo transaction completed successfully. No real charge was made.',
      amount: options.amount,
      timestamp: new Date().toISOString()
    };
  }

  async verifyPayment(transactionId: string): Promise<boolean> {
    return transactionId.startsWith('TXN-');
  }

  async refundPayment(transactionId: string, amount: number): Promise<PaymentResult> {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return {
      success: true,
      transactionId: `REF-${transactionId}`,
      mode: 'DEMO',
      message: `Refund of $${amount.toLocaleString()} processed in Demo Mode.`,
      amount,
      timestamp: new Date().toISOString()
    };
  }
}

export const paymentService = new PaymentService();
