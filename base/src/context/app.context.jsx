import { createContext, useContext, useState } from "react";

const appContext = createContext();

export const useAppStore = () => useContext(appContext);

const AppProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [notes, setNotes] = useState([]);
  const [students, setStudents] = useState([]);

  // storage - localstorage, database

  return (
    <appContext.Provider value={{ tasks, setTasks, notes, setNotes, students, setStudents }}>{children}</appContext.Provider>
  );
};

export { AppProvider };
