import { useState, useContext } from "react";
import styled from "styled-components";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import signImg from "../../assets/sign.jpg";
import { useEffect } from "react";

const Wrapper = styled.div`
  display: flex;
  min-height: 100vh;
  border:none;
`;

const ImageSection = styled.img`
flex: 1;
background: url(${signImg}) center / 60% no-repeat;


  @media (max-width: 768px) {
    display: none;
  }
`;
const Heading=styled.h2`
margin-bottom:15px;
`

const FormSection = styled.div`
  flex: 1;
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
const Direct=styled.span`
color:blue;
text-decoration:underline;
`;
const Text=styled.p`
margin-top:10px;`
;
const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
   useEffect(() => {
  setEmail("");
  setPassword("");
}, []);

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const data = await login(email, password);

    if (data.isAdmin) {
      navigate("/admin/books");
    } else {
      navigate("/");
    }

  } catch (error) {
    setError("Invalid email or password")
  }
};

  return (
    <Wrapper>
      <ImageSection />
      <FormSection>
        <Card>
          <Heading>Login</Heading>
          <form onSubmit={handleSubmit}>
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
            <Button type="submit">Login</Button>
          </form>

          {error && <Error>{error}</Error>}

          <Text>
            New user? <Link to="/register"><Direct>register</Direct></Link> here
          </Text>
        </Card>
      </FormSection>
    </Wrapper>
  );
};

export default Login;