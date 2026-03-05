import styled from "styled-components";
import { NavLink, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { FiMenu,FiX} from "react-icons/fi";
import ThemeToggle from "../common/ThemeToggle";
import logo from "../../assets/logo.png";

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 40px;
  border-bottom: 1px solid ${({ theme }) => theme.border};

  @media (max-width:768px){
    padding:15px 20px;
  }
`;

const Left = styled.div`
  display:flex;
  align-items:center;
  gap:30px;
`;

const Nav = styled.div`
  display:flex;
  gap:25px;

  @media(max-width:768px){
    display:none;
  }
`;

const StyledLink = styled(NavLink)`
  text-decoration:none;
  font-weight:500;

  &.active{
    border-bottom:2px solid ${({theme})=>theme.primary};
  }
`;

const Right = styled.div`
  display:flex;
  align-items:center;
  gap:20px;
`;

const Logout = styled.span`
  cursor:pointer;

  @media(max-width:768px){
    display:none;
  }
`;

const ThemeWrapper = styled.div`
  @media(max-width:768px){
    display:none;
  }
`;

const MenuIcon = styled.div`
  display:none;
  cursor:pointer;

  @media(max-width:768px){
    display:block;
  }
`;

const Sidebar = styled.div`
  position:fixed;
  top:0;
  right:${({open})=>open ? "0" : "-250px"};
  width:250px;
  height:100vh;
  background:${({theme})=>theme.card};
  border-left:1px solid ${({theme})=>theme.border};
  padding:40px 20px;
  transition:0.3s;

  display:flex;
  flex-direction:column;
  gap:25px;
`;

const AdminHeader = () => {

  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);

  const [sidebarOpen,setSidebarOpen] = useState(false);

  const handleLogout = () =>{
    logout();
    navigate("/login");
  }

  return (
    <>
      <Header>

        <Left>

          <img
            src={logo}
            alt="logo"
            height="45"
            width="180"
            style={{cursor:"pointer"}}
            onClick={()=>navigate("/admin/books")}
          />

        </Left>

        <Right>

          <Nav>
            <StyledLink to="/admin/books">Books</StyledLink>
            <StyledLink to="/admin/add-book">Add Book</StyledLink>
          </Nav>
          <ThemeWrapper>
            <ThemeToggle />
          </ThemeWrapper>

          <Logout onClick={handleLogout}>Logout</Logout>

          {/* Mobile Menu */}
          <MenuIcon onClick={()=>setSidebarOpen(true)}>
            <FiMenu size={22}/>
          </MenuIcon>

        </Right>

      </Header>

      {/* Mobile Sidebar */}
      <Sidebar open={sidebarOpen}>
        <FiX onClick={() => setSidebarOpen(false)} style={{ cursor: "pointer" }} />
        <StyledLink
          to="/admin/books"
          onClick={()=>setSidebarOpen(false)}
        >
          Books
        </StyledLink>

        <StyledLink
          to="/admin/add-book"
          onClick={()=>setSidebarOpen(false)}
        >
          Add Book
        </StyledLink>

        <ThemeToggle/>

        <span onClick={handleLogout} style={{cursor:"pointer"}}>
          Logout
        </span>

      </Sidebar>

    </>
  )
}

export default AdminHeader