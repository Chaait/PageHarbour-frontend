import { useContext } from "react";
import styled from "styled-components";
import { ThemeContext } from "../context/ThemeContext";
import light404 from "../assets/lighttheme_404error.jpg";
import dark404 from "../assets/darktheme_404error.jpg";

const Wrapper = styled.div`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Image = styled.img`
  max-width: 500px;
  width: 90%;
`;

const NotFound = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <Wrapper>
      <Image src={darkMode ? dark404 : light404} />
    </Wrapper>
  );
};

export default NotFound;