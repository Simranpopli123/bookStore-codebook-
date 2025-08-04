
import './App.css';

import {Header} from './components/Layouts/Header';
import {Footer} from './components/Layouts/Footer';
import {AllRoutes} from './routes/AllRoutes';
import {ScrollToTop} from './components/Others.js/ScrollToTop';


function App() {
  return (
    <div className="App dark:bg-slate-400">
      <Header/>
      <ScrollToTop/>
    <AllRoutes/>
     <Footer/>
    </div>
  );
}

export default App;
