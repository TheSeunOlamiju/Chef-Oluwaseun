import Header from "./components/header";
import Main from "./main";
import Footer from "./components/footer"

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="flex-1">
        <Main />
      </div>
      <Footer />
    </div>
  );
}
