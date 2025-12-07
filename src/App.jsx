import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Items from './pages/Items';
import Snacks from './pages/Snacks';
import Accounts from './pages/Accounts';
import AddItem from './pages/AddItem';
import AddSnack from './pages/AddSnack';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="items" element={<Items />} />
          <Route path="snacks" element={<Snacks />} />
          <Route path="snacks/add" element={<AddSnack />} />
          <Route path="items/add" element={<AddItem />} />
          <Route path="accounts" element={<Accounts />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
