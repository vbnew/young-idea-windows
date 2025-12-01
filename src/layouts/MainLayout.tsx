import { Outlet } from 'react-router-dom';
// import Header from '../Header';
// import Sidebar from '../Sidebar';

const MainLayout = () => {
  return (
    <div className="bg-wrap w-full h-full ">
      {/* <Header /> */}
      <div className="flex justify-center items-center h-full">
        {/* <Sidebar /> */}
        <div className="flex-1 p-x-5 flex justify-center items-center">
          <Outlet /> {/* 渲染嵌套路由的组件 */}
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
