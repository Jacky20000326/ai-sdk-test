import { PropsWithChildren } from "react";
import styles from "./GlobalLayout.module.css";
export const GlobalLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className={styles.page}>
      <main className={styles.main}>{children}</main>
    </div>
  );
};
