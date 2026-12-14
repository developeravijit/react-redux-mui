import { createBrowserRouter } from "react-router-dom";
import Wrapper from "../layout/Wrapper";
import Counter from "../components/Counter";
import User from "../components/User";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Wrapper />,
    children: [
      {
        index: true,
        element: <Counter />,
      },
      {
        path: "user",
        element: <User />,
      },
    ],
  },
]);

export default router;
