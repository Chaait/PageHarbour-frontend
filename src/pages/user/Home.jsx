import styled from "styled-components";
import homeImg from "../../assets/home.jpg";
import { useNavigate } from "react-router-dom";

const Wrapper = styled.div`
  display: flex;
  padding: 180px;
  align-items: center;
  justify-content: space-around;

  @media (max-width: 768px) {
    flex-direction: column;
    padding:50px
  }
`;

const TextSection = styled.div`
  max-width: 500px;
`;

const Title = styled.h1`
  margin-bottom: 20px;
`;

const Paragraph = styled.p`
  margin-bottom: 20px;
  font-size:15px
`;

const Button = styled.button`
  padding: 10px 20px;
  background: ${({ theme }) => theme.primary};
  border: none;
  color: white;
  border-radius: 5px;
  cursor: pointer;
`;

const Image = styled.img`
  width: 400px;
  heidht:500px;


  @media (max-width: 768px) {
    width: 300px;
    margin-top: 20px;
    order:-1;
    margin-bottom:20px;
  }
`;

const Home = () => {
  const navigate = useNavigate();

  return (
    <Wrapper>
      <TextSection>
        <Title>Books are a uniquely portable magic</Title>
        <Paragraph>
          A growing body of research indicates that reading literally changes
          your mind.Using MRI scans, researchers have confirmed Trusted Source that reading involves
         a complex network of circuits and signals in the brain. As your reading ability matures, those
         networks also get stronger and more sophisticated.
        </Paragraph>
        <Button onClick={() => navigate("/books")}>Explore</Button>
      </TextSection>

      <Image src={homeImg} />
    </Wrapper>
  );
};

export default Home;