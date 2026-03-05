import { useState, useContext } from "react";
import styled from "styled-components";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import signImg from "../../assets/sign.jpg";
import { useEffect } from "react";

const Wrapper = styled.div`
  display: flex;
  min-height: 100vh;
`;
const Heading=styled.h2`
margin-bottom:15px;`;
const Direct=styled.span`
color:blue;
text-decoration:underline;
`;

const ImageSection = styled.div`
flex: 1;
order:1;
background: url(${signImg}) center / 60% no-repeat;

  @media (max-width: 768px) {
    display: none;
  }
`;

const FormSection = styled.div`
  flex: 1;
  order:-1;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Card = styled.div`
  width: 350px;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px;
  margin-bottom: 15px;
`;

const Button = styled.button`
  width: 100%;
  padding: 10px;
  background: ${({ theme }) => theme.primary};
  color: white;
  border: none;
`;

const Error = styled.p`
  color: red;
  margin-top: 10px;
`;
const Text=styled.p`
margin-top:10px;`;

const Register = () => {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(name, email, password);
      navigate("/");
    } catch (err) {
      setError("User already exists");
    }
  };
  useEffect(() => {
  setName("");
  setEmail("");
  setPassword("");
}, []);

  return (
    <Wrapper>
      <ImageSection />
      <FormSection>
        <Card>
          <Heading>Register</Heading>
          <form onSubmit={handleSubmit}>
            <Input
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button type="submit">Register</Button>
          </form>

          {error && <Error>{error}</Error>}

          <Text>
            Already have account? <Link to="/login"><Direct>Login</Direct> here</Link>
          </Text>
        </Card>
      </FormSection>
    </Wrapper>
  );
};

export default Register;