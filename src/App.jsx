import MovieApp from './components/MovieApp';
import PersonalPage from './components/PersonalPage';
import CurrentTime from './components/CurrentTime';
import Pet from './components/Pet';

function App() {
  return (
    <div>  
      <h2>Завдання1-Улюблений фільм</h2>
      <MovieApp />
      
      <hr />
      <h2>Завдання2-Персональна сторінка</h2>
      <PersonalPage />
      
      <hr />
      <h2>Завдання3-Поточний час</h2>
      <CurrentTime />
      
      <hr />
      <h2>Завдання4-Домашній улюбленець</h2>
      <Pet />
    </div>
  );
}

export default App;