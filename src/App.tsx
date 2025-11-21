// import { useState } from 'react';
// import reactLogo from './assets/react.svg';
// import viteLogo from '/electron-vite.animate.svg';
import './App.css';
import RouterConfig from './router';
import { BrowserRouter as Router } from 'react-router-dom';

function App() {
  // const [count, setCount] = useState(0);

  return (
    <>
      <Router>
        <RouterConfig />
      </Router>
    </>
  );
}

export default App;
