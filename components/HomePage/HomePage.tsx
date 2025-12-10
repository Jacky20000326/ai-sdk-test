import styles from "../../app/page.module.css";
import honePageStyles from "./HomePage.module.css";
import { handleSubmit } from "./actions";
import { AdSwiper } from "./AdSwiper/AdSwiper";

export const Submit = () => {
  return <button type="submit">GO</button>;
};

export default function Home() {
  return (
    <>
      <h2>AI Chat</h2>
      <form action={handleSubmit}>
        <div className={styles.action_section}>
          <input type="text" name="prompt" id="prompt" />
          <Submit />
        </div>
      </form>
      {/* swiper */}
      <div className={honePageStyles.swiper_section}>
        <AdSwiper />
      </div>
    </>
  );
}
