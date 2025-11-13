import { useEffect, useState } from "react";
import "./App.css";
import Counter from "./components/counter";
import ProfileEditor from "./components/ProfileEditor";
import TodoList from "./components/TodoList";
import EffectExamples from "./components/EffectExamples";
import PostFetcher from "./components/PostFetcher";
import AdvancedCounter from "./components/AdvancedCounter";

function App() {
  // useState
  const [state, setState] = useState('');

  const fetchUser= async () => {
    const res = await fetch('http');
    const data = await res.json();
    setState(data);
  }
 
  //  always default to use --- useEffect(() => {}, []) avoid burning through your Api

  // useeffect
  useEffect(() => {
    // side effect logic
    console.log('Hello from use Effect');
    document.title = 'Hello useEffect';
    fetchUser();
  }, []);


  return (
    <div>
      {/* <h1>react effects</h1> */}
      {/* <h1>Post Fetcher</h1> */}

      {/* <Counter />

      <hr />
      
      <ProfileEditor/>

      <hr />

      <TodoList />

      <hr />

      <EffectExamples />

      <hr />

      <PostFetcher />

      <hr /> */}

      <AdvancedCounter />
    </div>
  );
}

export default App;
