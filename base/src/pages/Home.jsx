import { useState } from "react";
import "../styles/home.css";

const Home = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  };

  return (
    <div className="home">
      <button onClick={handleClick}>+</button>
      {count}
    </div>
  );
};

export default Home;
