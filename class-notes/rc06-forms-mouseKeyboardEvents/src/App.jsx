import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import FormEvents from "./components/FormEvents";
import FormObject from "./components/FormObject";
import MouseEvents from "./components/MouseEvents";
function App() {
  return (
    <>
      <FormEvents />
      <FormObject />
      <MouseEvents />
    </>
  );
}

export default App;
