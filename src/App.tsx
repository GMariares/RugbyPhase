import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Sessions } from './routes/Sessions';
import { Builder } from './routes/Builder';
import { Plan } from './routes/Plan';
import { Drills } from './routes/Drills';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Sessions />} />
        <Route path="/session/:id" element={<Builder />} />
        <Route path="/session/:id/plan" element={<Plan />} />
        <Route path="/drills" element={<Drills />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
