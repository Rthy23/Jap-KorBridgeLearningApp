import Index from "./pages/Index";
import Vocabulary from "./pages/Vocabulary";
import Grammar from "./pages/Grammar";
import Profile from "./pages/Profile";
import Review from "./pages/Review";
import NotFound from "./pages/NotFound";

export const routers = [
  {
    path: "/",
    name: "home",
    element: <Index />,
  },
  {
    path: "/vocabulary",
    name: "vocabulary",
    element: <Vocabulary />,
  },
  {
    path: "/grammar",
    name: "grammar",
    element: <Grammar />,
  },
  {
    path: "/profile",
    name: "profile",
    element: <Profile />,
  },
  {
    path: "/review",
    name: "review",
    element: <Review />,
  },
  /* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */
  {
    path: "*",
    name: "404",
    element: <NotFound />,
  },
];

declare global {
  interface Window {
    __routers__: typeof routers;
  }
}

window.__routers__ = routers;
