import { Route, Navigate, Routes, useLocation } from 'react-router-dom';
import { PrivateRouteProps } from '@/types/components/route';
import { privateRoutes, publicRoutes } from '@/routes/routes';
import { configAuthorise, configError, configRoutes } from '@/constants/routes';
import NullLayout from '@/layouts/NullLayout';
import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import NotFound from '@/pages/Error/NotFound';
import { baseRedirect } from '@/constants/SiderController';

const ProtectedRoutes = ({ isAuthenticated, allowedRoles = [] }: PrivateRouteProps) => {
  const isRouteProtected = (path: string) => {
    return configAuthorise.matcher.some(pattern =>
      new RegExp(pattern.replace(':path*', '.*')).test(path)
    );
  };

  const [shouldRender, setShouldRender] = useState<boolean>(true);
  const pathName = useLocation().pathname;

  useEffect(() => {
    setShouldRender(true);
  }, [isAuthenticated, allowedRoles, pathName]);

  const isBaseRoute = () => {
    return pathName === '/' || pathName === configRoutes.home;
  };

  const hasAccept = (): boolean => {
    const isAuthen = !!Cookies.get('accessToken') && !!Cookies.get('refreshToken');
    const isRole = allowedRoles && allowedRoles.length > 0;
    const _pathName = pathName === '/' || pathName === configRoutes.home;

    if (isAuthen && isRole && _pathName) {
      return true;
    }

    return false;
  };

  const getRedirectPath = (): string => {
    if (allowedRoles && allowedRoles.length > 0) {
      return baseRedirect[allowedRoles[0]] || configRoutes.home;
    }
    return configRoutes.home;
  };

  return (
    <Routes>
      {isBaseRoute() &&
        (hasAccept() ? (
          allowedRoles.length > 0 &&
          allowedRoles.some(role => allowedRoles.includes(role)) ? (
            <Route
              key='protected'
              path={pathName}
              element={<Navigate to={getRedirectPath()} />}
            />
          ) : (
            <Route
              key='unauthorized'
              path={pathName}
              element={<Navigate to={configError.UnAuthorize} />}
            />
          )
        ) : (
          <Route
            key='home'
            path='/'
            element={<Navigate to={configRoutes.home} />}
          />
        ))}

      {privateRoutes.map((route, index) => {
        const isAllowPermission = route.hasPermission ?? true;

        const Page = route.component;
        const Layout = route.layout ?? NullLayout;

        // Đoạn code này check lại sau!
        if (isRouteProtected(route.path) && !isAuthenticated) {
          return (
            <Route
              key={index}
              path={route.path}
              element={
                <Layout>
                  <Page />
                </Layout>
              }
            />
          );
        }

        if (
          allowedRoles &&
          route.allowedRoles.some(role => allowedRoles.includes(role)) &&
          isAllowPermission
        ) {
          return (
            <Route
              key={index}
              path={route.path}
              element={
                <Layout>
                  <Page />
                </Layout>
              }
            />
          );
        } else {
          return (
            <Route
              key={index}
              path={route.path}
              element={<Navigate to={configError.UnAuthorize} />}
            />
          );
        }
      })}

      {shouldRender &&
        publicRoutes.map((route, index) => {
          const Page = route.component;
          const Layout = route.layout ?? NullLayout;

          return (
            <Route
              key={index}
              path={route.path}
              element={
                <Layout>
                  <Page />
                </Layout>
              }
            />
          );
        })}

      <Route
        path='*'
        element={<NotFound />}
      />
    </Routes>
  );
};

export default ProtectedRoutes;
