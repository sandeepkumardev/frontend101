import { useAppStore } from "../context/app.context";
import "../styles/home.css";

const Home = () => {
  const { notes, tasks, students } = useAppStore();

  return <div className="home">3 tasks 23 docs 43 students</div>;
};

export default Home;
