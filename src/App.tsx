import { BrowserRouter, Route, Routes } from "react-router-dom"
import HomePage from "./pages/index"

import { useRef, useEffect } from "react";
import { Toast } from "primereact/toast";
import { toast } from "./utils/toast";

function App() {
  const toastRef = useRef<Toast>(null);

  useEffect(() => {
    const handleToast = (event: any) => {
      toastRef.current?.show(event);
    };

    toast.on(handleToast);
    return () => {
      toast.off(handleToast);
    };
  }, []);

  return (
    <>
    <Toast ref={toastRef} />
    <BrowserRouter>
      <Routes >
        <Route path="/" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App;