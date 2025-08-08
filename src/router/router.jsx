import { createBrowserRouter } from "react-router";
import HomeLayOut from "../LayOuts/HomeLayOut";
import About from "../Pages/About";
import Home from "../Pages/Home";
import Contact from "../Pages/Contact";
import Register from "../Pages/Register";
import LogIn from "../Pages/LogIn";
import Details from "../Pages/Details";
import PrivateRoute from "../Private/PrivateRoute";
import Loading from "../Pages/Loading";
import NotFound from "../Pages/Notfound";
import ForgotPassword from "../Pages/ForgotPassword";
import MyProfile from "../Pages/MyProfile";


const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayOut />,
    children: [
      {
        path: "/",
        element: <Home />,
         loader:  () => fetch('../event.json'),
      hydrateFallbackElement: <Loading/>
      },
      {
        path: "/about",
        element: (
          <PrivateRoute>
            <About />
          </PrivateRoute>
        ),
      },
      {
        path: "/contact",
        element: <Contact />,
        
      },
      {
        path: "/login",
        Component: LogIn,
      },
      {
        path: "/register",
        Component: Register,
      },
         {
        path: "/forgotpassword",
        Component: ForgotPassword,
      },
       {
        path: "/my-profile",
        element: (
          <PrivateRoute>
            <MyProfile />
          </PrivateRoute>
        ),
      },
      {
        path: "/event/:id",
        element: (
          <PrivateRoute>
            <Details />
          </PrivateRoute>
        ),
          loader:  () => fetch('../event.json'),
      hydrateFallbackElement: <Loading/>
      },
    ],
  },
 
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;



