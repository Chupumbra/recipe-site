import { useState } from 'react';  // для состояний
import Menu from './components/Menu/Menu';  // меню
import Main from './pages/Main/Index.js';  // импорт главной страницы
import Recipes from './pages/Recipes/Recipes';  // рецепты
import Recipe from './pages/RecipeInfo/Recipe';  // информация о рецепте
import Assistant from './pages/Assistant/Assistant';   // помощник
import Auto from './pages/Autorization/Auto';
import Registration from './pages/Registration/Registration';

function App() {
  const [page, setPage] = useState('Main');   // переход между страницами

  return (
    <>
      <Menu setPage={setPage} />
      {page === 'Main' && <Main />}
      {page === 'Recipes' && <Recipes />}
      {page === 'Recipe' && <Recipe />}
      {page === 'Assistant' && <Assistant />}
      {page === 'Auto' && <Auto setPage={setPage} />}
      {page === 'Registration' && <Registration setPage={setPage} />} 
    </>
  );
}

export default App;