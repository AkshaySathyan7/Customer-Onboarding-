import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import CustomerBasicInformation from './pages/customer-basic-information';
import CustomerAdditionalInformation from './pages/customer-additional-information';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default route */}
        <Route
          path="/"
          element={<Navigate to="/customer-basic-information" replace />}
        />

        {/* Customer Basic Information */}
        <Route
          path="/customer-basic-information"
          element={<CustomerBasicInformation />}
        />

        {/* Customer Additional Information */}
        <Route
          path="/customer-additional-information"
          element={<CustomerAdditionalInformation />}
        />
      </Routes>
    </BrowserRouter>
  );
}
