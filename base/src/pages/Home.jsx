import { useAppStore } from "../context/app.context";
import "../styles/home.css";

const Home = () => {
  const { notes, tasks, students } = useAppStore();

  console.log(notes, tasks, students);

  return (
    <div className="home">
      {tasks.length} tasks | {notes.length} docs | {students.length} students
    </div>
  );
};

export default Home;
