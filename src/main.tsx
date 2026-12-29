import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { Layout } from "./components/Layout";
import { Empty } from "./components/ui";
import "./index.css";
import { Cart } from "./pages/Cart";
import { Checkout } from "./pages/Checkout";
import { Home } from "./pages/Home";
import { LookbookPage } from "./pages/LookbookPage";
import { Orders, Wishlist } from "./pages/Lists";
import { ProductPage } from "./pages/ProductPage";
import { Render } from "./pages/Render";
import { Shop } from "./pages/Shop";

const router = createBrowserRouter([
  { path: "/__render", element: <Render /> },
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/shop", element: <Shop /> },
      { path: "/lookbook", element: <LookbookPage /> },
      { path: "/product/:slug", element: <ProductPage /> },
      { path: "/cart", element: <Cart /> },
      { path: "/checkout", element: <Checkout /> },
      { path: "/wishlist", element: <Wishlist /> },
      { path: "/orders", element: <Orders /> },
      { path: "*", element: <Empty stamp="Error / 404" title="This page doesn't exist." tone="bg-sale text-paper" /> },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={new QueryClient()}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>,
);
