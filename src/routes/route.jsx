import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/Layout";
// import About from "../components/About";
import CardShower from "../components/CardShower";
import Error from "../components/Error";
import { lazy } from "react";
import PostContainer from "../components/PostContainer";
import LikeCard from "../components/LikeCard";

const Grocery = lazy(() => import("../components/Grocery"));

const About = lazy(() => import("../components/About"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <CardShower />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/posts",
        element: <PostContainer />,
      },
      {
        path: "/grocery",
        element: <Grocery />,
      },
      {
        path: "/likeCard",
        element: <LikeCard />,
      },
    ],
    errorElement: <Error />,
  },
]);

export default router;
