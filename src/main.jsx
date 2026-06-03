import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { MetaProvider, MetaConsentBanner } from './lib/meta'
import { GTMProvider, GTMConsentBanner } from './lib/gtm'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <GTMProvider autoTrackPageViews={true} respectDoNotTrack={true}>
        <MetaProvider autoTrackPageViews={true} respectDoNotTrack={true}>
          <App />
          {/* Cookie consent banner for GDPR compliance */}
          <MetaConsentBanner />
          <GTMConsentBanner />
        </MetaProvider>
      </GTMProvider>
    </BrowserRouter>
  </React.StrictMode>
)