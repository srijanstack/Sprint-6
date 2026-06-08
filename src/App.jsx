import Header from "./Components/Header";
import Main from "./Components/Main";

function App() {
  return <>
  <Header/>
  <main className="p-5 flex items-center justify-center bg-gray-100">
    <Main/>
  </main>
  </>;
}

export default App;
