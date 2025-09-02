import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from './App';
import './index.css';
import { BrowserRouter } from 'react-router-dom';
// const queryClient = new QueryClient();
import { StatusBar, Style } from '@capacitor/status-bar';

StatusBar.setOverlaysWebView({ overlay: false }); 
StatusBar.setStyle({ style: Style.Dark }); 


ReactDOM.createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* <QueryClientProvider client={queryClient}> */}
        <BrowserRouter>
          <App />
        </BrowserRouter>
    {/* </QueryClientProvider> */}
  </StrictMode>
);
