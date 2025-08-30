import React from 'react';
import './App.css';
import "bootstrap/dist/css/bootstrap.min.css";
import "./Styles/Commonstyles.css";
import "remixicon/fonts/remixicon.css";
import Header from './Components/Header';
import Hero from './Components/Hero';
import Rewarding from './Components/Rewarding';
import Coopc from './Components/Coopc';
import Testimonial from './Components/Testimonial';
import Future from './Components/Future';
import Workus from './Components/Workus';
import Ready from './Components/Ready';
import Footer from './Components/Footer';
function App() {
  return (
   <>
<Header/>
<Hero/>
<Rewarding/>
<Coopc/>
<Future/>
<Workus/>
<Testimonial/>
<Ready/>
<Footer/>
   </>
  );
}

export default App;
