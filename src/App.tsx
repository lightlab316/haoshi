/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './layouts/Layout';
import Home from './pages/Home';
import ActivityList from './pages/ActivityList';
import ActivityDetail from './pages/ActivityDetail';
import ActivityForm from './pages/ActivityForm';
import Reviews from './pages/Reviews';
import Stories from './pages/Stories';
import Resources from './pages/Resources';
import ResourceDetail from './pages/ResourceDetail';
import About from './pages/About';
import Cooperate from './pages/Cooperate';
import Admin from './pages/Admin';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "activities", element: <ActivityList /> },
      { path: "activities/:id", element: <ActivityDetail /> },
      { path: "activities/:id/register", element: <ActivityForm /> },
      { path: "reviews", element: <Reviews /> },
      { path: "stories", element: <Stories /> },
      { path: "resources", element: <Resources /> },
      { path: "resources/:id", element: <ResourceDetail /> },
      { path: "about", element: <About /> },
      { path: "cooperate", element: <Cooperate /> },
    ]
  },
  {
    path: "/admin",
    element: <Admin />
  }
]);

export default function App() {
  return <RouterProvider router={router} />;
}
