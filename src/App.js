import React, { Suspense } from "react";

import Router from "./router/Router";
import { AppToastContainer } from "./@core/components/AppToast";

const App = () => {
  return (
    <>
      <Suspense fallback={null}>
        <Router />
      </Suspense>

      <AppToastContainer />
    </>
  );
};

export default App;
