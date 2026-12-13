import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Toast from '../ui/Toast';

export default function Layout(){
  return (
    <div className="min-h-screen flex flex-col w-full bg-[#f8f9fb] dark:bg-[#0f0f12]">
      <Navbar/>
      <main className="flex-1 w-full flex flex-col">
        <div className="flex-1 w-full">
          <Outlet/>
        </div>
      </main>
      <Footer/>
      <Toast/>
    </div>
  );
}
