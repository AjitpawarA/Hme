import { Customer } from './types';

const CUSTOMER_KEY = 'hme_customer';

export function saveCustomer(customer: Customer): void {
  localStorage.setItem(CUSTOMER_KEY, JSON.stringify(customer));
}

export function getCustomer(): Customer | null {
  const data = localStorage.getItem(CUSTOMER_KEY);
  return data ? JSON.parse(data) : null;
}

export function clearCustomer(): void {
  localStorage.removeItem(CUSTOMER_KEY);
}

export function isAuthenticated(): boolean {
  return getCustomer() !== null;
}
