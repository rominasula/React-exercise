import Navbar from './Navbar';
import './App.css';

function App() {
  const user = {
    isLoggedIn: true, // change to false for testing
    username: "Bob"
  };

  return (
    <div>
      <Navbar isLoggedIn={user.isLoggedIn} username={user.username} />
    </div>
  );
}

export default App;
