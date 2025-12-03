import {
  createBrowserRouter,
  RouterProvider
}
  from 'react-router-dom';
import {
  QueryClient,
  QueryClientProvider
}
  from '@tanstack/react-query';
import { lazy } from 'react';
import { ProductDetailPage } from '../pages/user/product_detail';
import { FilterProduct, ImageSlider, MainPage } from '../components';
import { LoginPage } from '../pages/user/login';
import { RegisterPage } from '../pages/user/register/register-page';
import { AdminDashBoardPage } from '../pages/admin/analystics-page';
import {  AdminLayout } from '../layouts/admin_dashboard/admin-layout';
import { AddProductPage } from '../pages/admin/product/add-product-page';

import { ContactSectionPage } from '../pages/user/contact_section/contact-section-page';
import { NewsPage } from '../pages/user/news/news-page';
import { NewsDetailPage } from '../pages/user/news_detail/news-detail';
import { ForkliftPartsPage } from '../pages/user/forklift_parts';
const MainLayout = lazy(() => import("../layouts").then(module => ({ default: module.MainLayout })));
const queryClient = new QueryClient();
const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: (
          <>
            <ImageSlider />
            <FilterProduct />
            <MainPage />
          </>
        ),
      },
      {
        path: 'product/:id',
        element: <ProductDetailPage />,
      },
      {
        path: 'login',
        element: <LoginPage />,
      },
      {
        path: 'register',
        element: <RegisterPage />,
      },

        {
        path: 'contact',
        element: <ContactSectionPage />,
      },
          {
        path: 'news',
        element: <NewsPage />,
      },
       {
        path: 'detail',
        element: <NewsDetailPage />,
      },
      {
        path:'forklift',
        element:<ForkliftPartsPage/>
      }
    
    ],
    
  },
   {
    path: "/admin",
    element: <AdminLayout />,  
    children: [
      {
        index: true,
        element: <AdminDashBoardPage />, 
      },
      
      {
        path: "add-product",
        element: <AddProductPage />,      
      },
    ],
  },
]);

export const AppRouter = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
};