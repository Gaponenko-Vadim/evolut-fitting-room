import React from "react";
import { Routes, Route } from "react-router-dom";
import SceneViewer from "./components/SceneViewer/index";
import ControlPanel from "./components/ControlPanel";
import Wardrobe from "./components/Wardrobe";
import styles from "./App.module.css"; // ← убедись что импорт правильный

const App: React.FC = () => {
  return (
    <div className={styles.app}>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <div className={styles.controlsSection}>
                <ControlPanel />
              </div>

              <div className={styles.sceneSection}>
                <SceneViewer />
              </div>

              <div className={styles.wardrobeSection}>
                <Wardrobe />
              </div>
            </>
          }
        />
      </Routes>
    </div>
  );
};

export default App;
