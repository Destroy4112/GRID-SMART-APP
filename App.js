import installAxiosInterceptor from "@/config/axios.interceptor";
import { appQueryClient } from "@/hooks/useStore";
import { navigationRef, onNavReady } from "@/navigation/AuthNavigation";
import RootNavigation from "@/navigation/RootNavigation";
import { makeStore } from "@/redux/store";
import { toastConfig } from "@/utilities/alerts/toastConfig";
import { forceLogout } from "@/utilities/logout/logout.utility";
import { NavigationContainer } from "@react-navigation/native";
import { QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import Toast from "react-native-toast-message";
import { Provider } from "react-redux";
import "./src/assets/css/styles.css";

export default function App() {
  const [store, setStore] = useState(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const s = await makeStore();
      if (!mounted) return;

      installAxiosInterceptor({
        onTokenExpired: async () => {
          await forceLogout(s, { showAlert: true });
        },
      });

      setStore(s);
    })();

    return () => { mounted = false; };
  }, []);

  if (!store) return null;

  return (
    <Provider store={store}>
      <QueryClientProvider client={appQueryClient}>
        <NavigationContainer ref={navigationRef} onReady={onNavReady}>
          <RootNavigation />
        </NavigationContainer>
        <Toast config={toastConfig} topOffset={60} />
      </QueryClientProvider>
    </Provider>
  );
}
