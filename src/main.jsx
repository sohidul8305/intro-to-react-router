import { StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import Root from './components/Root/Root';
import Home from './components/Root/Hom/Home'
import Mobiles from './components/Root/Mobil/Mobiles';
import './index.css';
import App from './App';

import {
  createBrowserRouter,
  RouterProvider
} from "react-router-dom";
import Laptops from './components/Root/Laptops/Laptops';
import users from './components/Root/Uesrs/users';
import Users2 from './components/Root/Users2/Users2';
import UserDetails from './components/Root/UserDetails/UserDetails';

const userspromise = fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json());

const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'mobiles', Component: Mobiles },
      { path: 'laptops', Component: Laptops },
      {
        path: 'users',
        loader: () => fetch('https://jsonplaceholder.typicode.com/users'),
        Component: users
      },
      {
        path: 'users2',
        element: <Suspense fallback={<span>Loading....</span>}>

          <Users2 userspromise={userspromise}></Users2>
        </Suspense>
      },
      {
        path: 'users/:userId',
        loader: async ({ params }) => {
          console.log('params inside the loader', params.userId);

          return fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`);
        },
        Component: UserDetails
      }

    ]
  },
  {
    path: '/about',
    element: <div>About me here</div>
  },
  {
    path: '/app',
    element: <App />
  },
  {
    path: '/app2',
    element: <App />
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
