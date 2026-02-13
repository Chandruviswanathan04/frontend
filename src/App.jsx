import { useEffect } from "react";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import AppRoutes from "./routes/AppRoutes";
import { useLocation } from "react-router-dom";

// const App = () => (
//   useEffect(()=>{

//   },[])


//   return <h1></h1>

// );


function App() {

  let location = useLocation().pathname

  useEffect(()=>{
    window.scrollTo({
      top:"0",
    })
  },[location]);

  return (
    <>
    <Header />
    <main className="bg-white min-h-screen">
      <AppRoutes />
    </main>
    <Footer />
    </>
  )
}


export default App;
