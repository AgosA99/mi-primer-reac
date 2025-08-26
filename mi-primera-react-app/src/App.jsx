
import './App.css';
import Counter from './components/Counter';

const App = () => {

  const title = 'Counter App';
  return (
    <>
      <div>
        <Counter title={title}/>
      </div>
    </>
  )
}

export default App
