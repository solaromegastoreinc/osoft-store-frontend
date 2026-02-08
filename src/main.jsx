import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { MetaProvider, MetaConsentBanner } from './lib/meta'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <MetaProvider autoTrackPageViews={true} respectDoNotTrack={true}>
        <App />
        {/* Cookie consent banner for GDPR compliance */}
        <MetaConsentBanner />
      </MetaProvider>
    </BrowserRouter>
  </React.StrictMode>
)