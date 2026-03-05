import { useContext } from "react";
import styled from "styled-components";
import { ThemeContext } from "../../context/ThemeContext";
import { FiSun, FiMoon } from "react-icons/fi";

const Toggle = styled.div`
  cursor: pointer;
  font-size: 22px;
  display: flex;
  align-items: center;
`;

const ThemeToggle = () => {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <Toggle onClick={toggleTheme}>
      {darkMode ? <FiSun /> : <FiMoon />}
    </Toggle>
  );
};

export default ThemeToggle;