import { Suspense, useContext, useEffect, useState } from "react";
import Heading from "./Heading";
import { Outlet } from "react-router-dom";
import UserContext from "../utils/UserContext";

function Layout() {
  const [state, setState] = useState();

  return (
    <UserContext.Provider value={{ userInfo: state, setState }}>
      <div className="main-container">
        <Heading />
        <Suspense
          fallback={<h1 className="text-4xl text-green-500">Loading...</h1>}
        >
          <Outlet />
        </Suspense>
      </div>
    </UserContext.Provider>
  );
}

export default Layout;
