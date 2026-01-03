import Footer from "./component/Footer";
import Header from "./component/Header";
import Home from "./pages/Home";

export default function App() {
  return (
    <div className="h-screen w-full flex flex-col">
      <Header />
      <div className="flex-1">
        <Home />
      </div>
      <Footer />
    </div>
  );
}
