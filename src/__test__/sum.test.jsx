import { expect, it, test } from "vitest";
import { render, screen } from "@testing-library/react";
import store from "../redux/store";
import { Provider, useSelector } from "react-redux";
import Card from "../components/Card";
import { useGetUsersQuery } from "../slices/foodApiSlice";
import UserContext from "../utils/UserContext";
import { useState } from "react";

it("should show the Post componet ", () => {
  const [state, setState] = useState();
  const { data } = useGetUsersQuery(10);
  render(
    <UserContext.Provider value={{ userInfo: state, setState }}>
      <Provider store={store}>
        <Card cardInfo={data} />
      </Provider>
      ,
    </UserContext.Provider>,
  );
});
