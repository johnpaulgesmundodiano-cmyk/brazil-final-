import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import Menu from './components/Menu';
import {BrowserRouter,Routes, Route} from 'react-router'
import Home from "./pages/Home";
import Notebook from "./pages/Notebook";
import Attachment from "./pages/Attachment";
import User from "./pages/User";
import Tag from "./pages/Tag";
import NoteTag from "./pages/NoteTag";

function App() {

  return (
    <>
      <div className="App-content">
        <BrowserRouter>
        <Menu />
        <Routes>
          <Route path="/" element= {<Home />} />
          <Route path="/notebook" element= {<Notebook />} />
          <Route path="/attachment" element= {<Attachment/>} />
          <Route path="/user" element= {<User />} />
          <Route path="/tag" element= {<Tag/>} />
          <Route path="/notetag" element= {<NoteTag/>} />
</Routes>
</BrowserRouter>    
      </div>
    </>
  );
}

export default App;
