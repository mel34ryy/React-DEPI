import Main from "../components/Main";
import Navbar from "../components/Navbar";
import RightSidebar from "../components/RightSidebar";
import Sidebar from "../components/Sidebar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="container-fluid">
        <div className="main row">
          <Sidebar />
          <Main />
          <RightSidebar />
        </div>
      </main>
    </>
  );
}
