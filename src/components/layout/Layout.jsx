import UserHeader from "./UserHeader";

const Layout = ({ children }) => {
  return (
    <>
      <UserHeader />
      {children}
    </>
  );
};

export default Layout;