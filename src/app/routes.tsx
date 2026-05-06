import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';
import { EmailInbox } from './components/EmailInbox';
import { EmailDetail } from './components/EmailDetail';
import { VesselManagement } from './components/VesselManagement';
import { VesselDetail } from './components/VesselDetail';
import { AddVessel } from './components/AddVessel';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Login />,
  },
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: 'dashboard',
        element: <Dashboard />,
      },
      {
        path: 'emails',
        element: <EmailInbox />,
      },
      {
        path: 'email/:id',
        element: <EmailDetail />,
      },
      {
        path: 'vessels',
        element: <VesselManagement />,
      },
      {
        path: 'vessel/:id',
        element: <VesselDetail />,
      },
      {
        path: 'vessels/add',
        element: <AddVessel />,
      },
    ],
  },
]);
