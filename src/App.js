// import Sidebar from "./Component/Sidebar";
import Rought from "./Component/Rought";
import TodoApp from "./Component/TodoApp";
function App() {
  return (
    <div className="itam__container">
      {/* <div>
        <Sidebar />
      </div> */}
      <div>
        <Rought path="/">
          <TodoApp />
        </Rought>
      </div>
    </div>
  );
}
export default App;
