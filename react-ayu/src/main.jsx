import React from 'react';
import ReactDOM from 'react-dom/client';
import RoutesIndex from "./routes/index.jsx";
import App from './App.jsx';
//import BrowserRouter dari react router
import { BrowserRouter } from 'react-router-dom';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
      <BrowserRouter>
      <App>
        <RoutesIndex />
      </App>
      </BrowserRouter>
  </React.StrictMode>,
)