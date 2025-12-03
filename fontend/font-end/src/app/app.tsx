import { Suspense } from "react";

import { AppRouter } from "../app_router";
import type { DefaultFcProps, HasClasses } from "../react_utils";
import { Loading } from "../components";
import { ToastContainer } from "react-toastify";

export const App: React.FC<Partial<DefaultFcProps & HasClasses>> = ({
  classes = {}
}) => {
  return (

      <div className={classes.appContainer}>
        <Suspense fallback={<Loading />}>
          <ToastContainer />
          <AppRouter />
        </Suspense>
      </div>
  );
};
