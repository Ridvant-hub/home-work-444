import { useContext } from "react";
import { AppContext } from "../context/AppContext.jsx";
import ThemeSwitcher from "./ThemeSwitcher.jsx";
import UserSection from "./UserSection.jsx";

const Layout = () => {
  const { theme } = useContext(AppContext);

  return (
    <div className={`app app--${theme}`}>
      <header className="app__header">
        <div className="app__header-content">
          <div className="app__logo">⚛️</div>
          <h1 className="app__title">React Context Demo</h1>
          <p className="app__subtitle">Демонстрація використання React Context API</p>
        </div>
      </header>

      <main className="app__main">
        <ThemeSwitcher />
        <UserSection />
      </main>
    </div>
  );
};

export default Layout;
