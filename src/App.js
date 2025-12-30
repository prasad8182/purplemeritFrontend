import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import './App.css';
import Header from './Header';
import Footer from './Footer';
import Register from './components/Register';
import LoginPage from './components/LoginPage';
import HomePage from './HomePage';
import Routings from './Routings';
import { useLocation } from 'react-router-dom';

function App() {
  const location = useLocation()
  const hideLayoutRoutes = ['/admindashboard', '/userdashboard']
  const hideLayout = hideLayoutRoutes.includes(location.pathname)
  return (
    <div className="App">
      {!hideLayout && <Header />}
      <Routings />
      {!hideLayout && <Footer />}
    </div>
  );
}

export default App;
