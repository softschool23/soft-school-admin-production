const MainLayout = ({ children }) => {
  return (
    <div className="px-5 pt-10 h-[100vh] bg-main-bg sm:bg-[#F5F5F5]">
      {children}
    </div>
  );
};

export default MainLayout;
