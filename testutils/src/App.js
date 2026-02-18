import './App.css';
import Navbar from './components/Navbar';
import Textarea from './components/Textarea';

function App() {
  return (
    <div>
      <Navbar/>
      <div className='container mt-5'>
        <Textarea/>
      </div>
    </div>
  );
}

export default App;
