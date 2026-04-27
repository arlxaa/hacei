import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { HomePage } from "./components/home/HomePage";
import { ServicesPage } from "./components/services/ServicesPage";
import { BookingPage } from "./components/booking/BookingPage";
import { AboutPage } from "./components/about/AboutPage";
import { SearchPage } from "./components/search/SearchPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: "services", Component: ServicesPage },
      { path: "search", Component: SearchPage },
      { path: "booking", Component: BookingPage },
      { path: "about", Component: AboutPage },
    ],
  },
]);