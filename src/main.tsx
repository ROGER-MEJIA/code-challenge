import './mockApi';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import OrderSummaryMemo from './components/OrderSummary';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <OrderSummaryMemo userId='1' />
  </StrictMode>,
);
