import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import 'antd/dist/antd.css'
import store from './app/store.js'
import { Provider } from 'react-redux'
import ErrorBoundary from './components/ErrorBoundary.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </Provider>
    </BrowserRouter>
  </StrictMode>,
)

//createRoot is a method from the React DOM library that initializes a React application by creating a root container for rendering React components. It is part of the React 18 update, which introduced concurrent rendering capabilities. The createRoot method is used to create a root that can manage updates more efficiently, allowing for improved performance and responsiveness in React applications.
