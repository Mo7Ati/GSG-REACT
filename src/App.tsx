import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Characters from './pages/Characters';
import CharacterDetails from './pages/CharacterDetails';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Characters />} />
        <Route path="/character/:id" element={<CharacterDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
