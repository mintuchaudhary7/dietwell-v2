"use client";

//the purpose of creating this page is that layout page is a server file and it cannot have use client
//in it. so seperate client and server, i have to create this page

import AppProvider, { AppContext } from "@/context/appContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Loader from "@/components/Loader";
import { useAppContext } from "@/context/appContext";

function InnerApp({ children }: { children: React.ReactNode }) {
  // const { loading } = useContext(AppContext);
  const { loading } = useAppContext(); 

  if (loading) return <Loader />; // 🔥 BLOCK UI

  return <>{children}</>;
}

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      <InnerApp>{children}</InnerApp>
      <ToastContainer position="top-right" autoClose={3000} />
    </AppProvider>
  );
}
