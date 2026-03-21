
import './App.css'
import Todo from './Components/todo'
import { Provider} from 'react-redux';
import { store } from './App/store';
import AddForm from './Components/AddForm';
function App() {
  return (
    <>
    <Provider store={store}>
      <Todo />
    </Provider>
    </>
  )
}

export default App
