import React from "react";
import { Camera, Upload, Settings, User } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import { setHeight, setBodyType } from "../../store.ts/slices/avatarSlice";
import styles from "./ControlPanel.module.css";

const ControlPanel: React.FC = () => {
  const dispatch = useAppDispatch();
  const avatar = useAppSelector((state) => state.avatar);

  return (
    <div className={styles.panel}>
      <div className={styles.container}>
        <div className={styles.actions}>
          <button className={styles.primaryButton}>
            <Upload size={18} />
            Загрузить фото
          </button>
          <button className={styles.secondaryButton}>
            <Camera size={18} />
            Включить камеру
          </button>
        </div>

        <div className={styles.navigation}>
          <span className={styles.navigationLabel}>
            Рост: {avatar.height}см
          </span>
          <input
            type="range"
            min="150"
            max="200"
            value={avatar.height}
            onChange={(e) => dispatch(setHeight(Number(e.target.value)))}
            className={styles.slider}
          />

          <select
            value={avatar.bodyType}
            onChange={(e) => dispatch(setBodyType(e.target.value as any))}
            className={styles.select}
          >
            <option value="slim">Худой</option>
            <option value="average">Средний</option>
            <option value="athletic">Атлетичный</option>
          </select>
        </div>

        <div className={styles.settings}>
          <button className={styles.iconButton}>
            <User size={18} />
          </button>
          <button className={styles.iconButton}>
            <Settings size={18} />
          </button>
          <div className={styles.avatar}></div>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;
