import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import AgentsOverview from './components/AgentsOverview';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="agents" element={<AgentsOverview />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
