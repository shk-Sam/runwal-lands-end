import './App.scss';
import About from './components/About';
import Amenities from './components/Amenities';
import Configuration from './components/Configuration';
import Connectivity from './components/Connectivity';
import Gallery from './components/Gallery';
import GetInTouch from './components/GetInTouch ';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import Highlights from './components/Highlights';
import LastSec from './components/LastSec';
import Overview from './components/Overview';

function App() {
  return (
    <div className="App">
      <Header />
      <HeroBanner />
      <Overview/>
      <Highlights/>
      <Configuration/>
      <Amenities/>
      <Gallery/>
      <Connectivity/>
      <About/>
      <GetInTouch/>
      <LastSec/>
    </div>
  );
}

export default App;
