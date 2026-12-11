import { createContext, useContext, useEffect, useState } from "react";

const appContext = createContext();

export const useAppStore = () => useContext(appContext);

const AppProvider = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState([]);
  const [notes, setNotes] = useState([]);
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const localTasks = JSON.parse(localStorage.getItem("tasks"));
    if (localTasks) setTasks(localTasks);
    setLoading(false);
  }, []);

  return (
    <appContext.Provider value={{ tasks, setTasks, notes, setNotes, students, setStudents }}>
      {loading ? <div className="loading">Loading...</div> : children}
    </appContext.Provider>
  );
};

export { AppProvider };
