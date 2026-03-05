import styled from "styled-components";

const Wrapper = styled.div`
  position: fixed;
  bottom: 20px;
  left: 20px;
  background: green;
  color: white;
  padding: 10px 20px;
  border-radius: 6px;
  z-index: 999;
`;

const Toast = ({ message }) => {
  return <Wrapper>{message}</Wrapper>;
};

export default Toast;