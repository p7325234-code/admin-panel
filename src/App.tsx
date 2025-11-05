import { Authenticated, Refine } from "@refinedev/core";
import { RefineKbarProvider } from "@refinedev/kbar";
import { BrowserRouter, Route, Routes, Outlet } from "react-router";
import routerBindings, { NavigateToResource, UnsavedChangesNotifier } from "@refinedev/react-router";
import {
  DashboardOutlined,
  TeamOutlined,
  GlobalOutlined,
  PictureOutlined,
  UserOutlined,
  FormOutlined,
  TrophyOutlined,
  BankOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import { App as AntdApp } from "antd";
import { ThemedLayoutV2, ThemedSiderV2, useNotificationProvider, ThemedTitleV2, AuthPage } from "@refinedev/antd";

import "@refinedev/antd/dist/reset.css";

import { authProvider } from "./providers/auth";
import { createDataProvider } from "./providers/data";
import { RefineAiErrorComponent } from "./components/catch-all";
import { DashboardPage } from "./pages/dashboard";
import { UserList } from "./pages/users/list";
import { UserEdit } from "./pages/users/edit";
import { UserCreate } from "./pages/users/create";

const App = () => {
  return (
    <BrowserRouter>
      <RefineKbarProvider>
        <AntdApp>
          <Refine
            routerProvider={routerBindings}
            dataProvider={createDataProvider()}
            authProvider={authProvider}
            notificationProvider={useNotificationProvider}
            resources={[
              {
                name: "users",
                list: "/users",
                create: "/users/create",
                edit: "/users/edit/:id",
                meta: {
                  icon: <UserOutlined />,
                  label: "Users",
                },
              },
            ]}
            options={{
              syncWithLocation: true,
              warnWhenUnsavedChanges: true,
            }}>
            <Routes>
              <Route
                element={
                  <Authenticated key="auth-pages" fallback={<Outlet />}>
                    <NavigateToResource resource="dashboard" />
                  </Authenticated>
                }>
                <Route path="/login" element={<AuthPage type="login" />} />
              </Route>

              <Route
                element={
                  <Authenticated key="protected-routes">
                    <ThemedLayoutV2
                      Title={({ collapsed }) => <ThemedTitleV2 collapsed={collapsed} text="Admin Panel" />}
                      Sider={(props) => <ThemedSiderV2 {...props} />}>
                      <Outlet />
                    </ThemedLayoutV2>
                  </Authenticated>
                }>
                <Route index element={<DashboardPage />} />
                <Route path="/users">
                  <Route index element={<UserList />} />
                  <Route path="create" element={<UserCreate />} />
                  <Route path="edit/:id" element={<UserEdit />} />
                </Route>
                <Route path="*" element={<RefineAiErrorComponent />} />
              </Route>
            </Routes>

            <UnsavedChangesNotifier />
          </Refine>
        </AntdApp>
      </RefineKbarProvider>
    </BrowserRouter>
  );
};

export default App;
