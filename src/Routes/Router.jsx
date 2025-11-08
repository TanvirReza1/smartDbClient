import { createBrowserRouter, Router } from "react-router";

import RootLayout from "../LayOuts/RootLayout";
import Home from "../Pages/Home";
import AllProducts from "../Pages/AllProducts";
import Register from "../Pages/Register";
import MyProducts from "../Pages/MyProducts";
import MyBids from "../Pages/MyBids";
import Details from "../Components/Details";
import PrivateRoute from "../Private/PrivateRoute";
import CreateProducts from "../Components/CreateProducts";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "home",
        Component: Home,
      },
      {
        path: "allProducts",
        Component: AllProducts,
      },
      {
        path: "register",
        Component: Register,
      },
      {
        path: "myProducts",
        element: (
          <PrivateRoute>
            <MyProducts></MyProducts>
          </PrivateRoute>
        ),
      },
      {
        path: "myBids",
        element: (
          <PrivateRoute>
            <MyBids></MyBids>
          </PrivateRoute>
        ),
      },
      {
        path: "details/:id",
        loader: ({ params }) =>
          fetch(`http://localhost:3000/products/${params.id}`),
        element: (
          <PrivateRoute>
            {" "}
            <Details></Details>{" "}
          </PrivateRoute>
        ),
      },
      {
        path: "createAProduct",
        element: <CreateProducts></CreateProducts>,
      },
    ],
  },
]);

export default router;
