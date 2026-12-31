import { BrowserRouter } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Router from "./app/router";

function App() {
  return (
    <>
      <BrowserRouter>
        <Layout>
          <Router />
        </Layout>
      </BrowserRouter>
    </>
  );
}

export default App;
