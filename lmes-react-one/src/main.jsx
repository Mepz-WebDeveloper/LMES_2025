import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { ErrorBoundary } from "react-error-boundary";
import { LoginProvider } from "./Context/LoginContext.jsx";
import { MailProvider } from "./Context/MailContext.jsx";
import { Provider } from "react-redux";
import CounterStore from "./Redux/store";
function FallBackComponent() {
  return <>404 Error not found</>;
}
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ErrorBoundary FallbackComponent={FallBackComponent}>
        <LoginProvider>
          <MailProvider>
            <Provider store={CounterStore}>
              <App />
            </Provider>
          </MailProvider>
        </LoginProvider>
      </ErrorBoundary>
    </BrowserRouter>
  </StrictMode>,
);
