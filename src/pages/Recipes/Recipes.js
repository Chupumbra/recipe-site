import { useState } from 'react';

import './Recipes.css';
import LeftMenu from '../../components/LeftMenu/LeftMenu'; // импорт левого меню
import recipes from '../../data/recipes.json'  // импорт бд с рецептами
import Recipe from '../../pages/RecipeInfo/Recipe';    // страница с рецептом

import searchIcon from '../../assets/images/searchIcon.png';

export default function Recipes() {
  // состояние для категории
  const [selectedCategory, setSelectedCategory] = useState("все");
  
  // состояние для поискового запроса
  const [searchQuery, setSearchQuery] = useState("");
  
  // фильтрация с учетом категории и поискового запроса
  const filteredRecipes = recipes.recipes.filter((recipe) => {
    // если категория не все и она не выбрана
    if (selectedCategory !== 'все' && recipe.category !== selectedCategory) {
      return false;
    }
    // поиск по названию рецепта
    return recipe.name.toLowerCase().includes(searchQuery.toLowerCase());
  })

  // функция для обработки отправки формы
  const handleSubmit = (event) => {
    event.preventDefault(); // предотвращение перезагрузки страницы
  };

  const [selectedRecipe, setSelectedRecipe] = useState(null);

  // если выбран рецепт, то показать его страницу
  if (selectedRecipe) {
    return <Recipe recipe={selectedRecipe} onBack={() => setSelectedRecipe(null)} />;
  }

  return (
    <>
      <div className="main-layout">
        <LeftMenu 
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        {/* Правая часть с каталогом */}
        <div className="content">
          <div className='top-elements'>
            <p>Каталог рецептов</p>
            <search>
              <form action="search" onSubmit={handleSubmit}>
                <div className="search-container">
                  <input 
                    type="search" 
                    placeholder="Поиск" // надпись внутри поля
                    value={searchQuery} // связь с состояние
                    // установка для изменения значения
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button type="submit">
                    <img src={searchIcon} alt="Поиск" className='search-icon'/>
                  </button>
                </div>
              </form>
            </search>
          </div>
          <div className='catalog'>
            {filteredRecipes.length > 0 ? (
              filteredRecipes.map((recipe) => (
                <div
                  key={recipe.id}
                  className="recipe-card"
                  onClick={() => setSelectedRecipe(recipe)}>
                  <img src={recipe.image} alt={recipe.name} />
                  <p>{recipe.name}</p>
                </div>
              ))
            ) : (
              <p className='catalog-no'>Нет совпадающих рецептов</p>
            )}
          </div>
        </div>
      </div>
    </>
    
  );
}
