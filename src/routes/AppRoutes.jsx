import { createBrowserRouter } from "react-router";
import MainLayout from "../components/layouts/MainLayout";
import ServicesLayout from "../components/layouts/ServicesLayout";
import Home from "../pages/Home";
import About from "../pages/About";
import Services from "../pages/Services";
import CompleteFitoutWorks from "../pages/services/completeFitoutWorks";
import InteriorDesign from "../pages/services/InteriorDesign";
import StretchCeilings from "../pages/services/StretchCeilings";
import GypsumWorks from "../pages/services/GypsumWorks";
import JoineryWorks from "../pages/services/JoineryWorks";
import PaintWallFinish from "../pages/services/PaintWallFinish";
import Flooring from "../pages/services/Flooring";
import ElectricalWorks from "../pages/services/ElectricalWorks";
import Hvac from "../pages/services/Hvac";
import GlassAluminiumSteelWorks from "../pages/services/GlassAluminiumSteelWorks";
import LightingSolutions from "../pages/services/LightingSolutions";
import Architecture from "../pages/services/lighting-solutions/Architecture";
import Retail from "../pages/services/lighting-solutions/Retail";
import Industrial from "../pages/services/lighting-solutions/Industrial";
import Decorative from "../pages/services/lighting-solutions/Decorative";
import Facade from "../pages/services/lighting-solutions/Facade";
import Landscape from "../pages/services/lighting-solutions/Landscape";
import Contact from "../pages/Contact";
import LightingSolutionsLayout from "../components/layouts/LightingSolutionsLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "services",
        element: <ServicesLayout />,
        children: [
          {
            index: true,
            element: <Services />,
          },
          {
            path: "complete-fitout-works",
            element: <CompleteFitoutWorks />,
          },
          {
            path: "interior-design",
            element: <InteriorDesign />,
          },
          {
            path: "stretch-ceilings",
            element: <StretchCeilings />,
          },
          {
            path: "lighting-solutions",
            element: <LightingSolutionsLayout />,
            children: [
              {
                index: true,
                element: <LightingSolutions />,
              },
              {
                path: "architecture",
                element: <Architecture />,
              },
              {
                path: "retail",
                element: <Retail />,
              },
              {
                path: "industrial",
                element: <Industrial />,
              },
              {
                path: "decorative",
                element: <Decorative />,
              },
              {
                path: "facade",
                element: <Facade />,
              },
              {
                path: "landscape",
                element: <Landscape />,
              },
            ],
          },
          {
            path: "gypsum-works",
            element: <GypsumWorks />,
          },
          {
            path: "joinery-works",
            element: <JoineryWorks />,
          },
          {
            path: "painting-wall-finish",
            element: <PaintWallFinish />,
          },
          {
            path: "flooring",
            element: <Flooring />,
          },
          {
            path: "electrical-works",
            element: <ElectricalWorks />,
          },
          {
            path: "hvac",
            element: <Hvac />,
          },
          {
            path: "glass-aluminium-steel-works",
            element: <GlassAluminiumSteelWorks />,
          },
        ],
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "*",
        element: <Home />,
      },
    ],
  },
]);

export default router;
