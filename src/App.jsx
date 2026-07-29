import Header from './components/Header';
import Welcome from './components/Welcome';
import Agents from './components/Agents';
import History from './components/History';
import Apartments from './components/Apartments';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <>
      <Header />
      <main>
        <Welcome />
        <Apartments />
        <History />
        <Agents />
      </main>
      <Footer />
    </>
  );
}

export default App;