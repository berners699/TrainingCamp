import Header from './layout/Header';
import styles from './App.less';

export default function App(props) {
  console.log(styles)
  return (
    <div className={styles.main}>
      <Header />
    </div>
  );
};
