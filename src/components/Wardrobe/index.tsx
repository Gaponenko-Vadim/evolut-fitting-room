import React from "react";
import styles from "./Wardrobe.module.css";

const Wardrobe: React.FC = () => {
  const clothingItems = [
    { id: 1, name: "Футболка", color: "#ef4444" },
    { id: 2, name: "Джинсы", color: "#3b82f6" },
    { id: 3, name: "Куртка", color: "#10b981" },
    { id: 4, name: "Платье", color: "#8b5cf6" },
    { id: 5, name: "Юбка", color: "#f59e0b" },
  ];

  return (
    <div className={styles.wardrobe}>
      <div className={styles.header}>
        <h3 className={styles.title}>Гардероб</h3>
      </div>

      <div className={styles.items}>
        {clothingItems.map((item) => (
          <button
            key={item.id}
            className={styles.item}
            onClick={() => console.log("Selected:", item.name)}
          >
            <div
              className={styles.itemIcon}
              style={{ backgroundColor: item.color }}
            />
            <span className={styles.itemName}>{item.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Wardrobe;
