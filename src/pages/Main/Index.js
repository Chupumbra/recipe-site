import { useState } from 'react';

import recipes from '../../data/recipes.json';
import Recipe from '../../pages/RecipeInfo/Recipe'; // страница рецепта
import './Index.css';

export default function Main() {

  function closeModal() {
    document.getElementById('myModal').style.display = 'none';
  }

  function openModal() {
    document.getElementById('myModal').style.display = 'block';
  }

  window.onclick = function (event) {
    let modal = document.getElementById('myModal');
    if (event.target == modal) {
      modal.style.display = 'none';
    }
  }

  const [selectedRecipe, setSelectedRecipe] = useState(null);

  if (selectedRecipe) {
    return <Recipe recipe={selectedRecipe} onBack={() => setSelectedRecipe(null)} />;
  }

  const topRecipes = [...recipes.recipes]
    .sort((a, b) => b.likes - a.likes)
    .slice(0, 3);   // 3 рецепта с наибольшим кол-вом лайков

  return (
      <>

      <div className="main-layot">
        <div id="myModal" className="modal">
          <div className="modal-content">
            <span className="close" onClick={closeModal}>&times;</span>
            <h1>Авторизация</h1>
            <p>Только авторизованные пользователи могут пользоваться Помощником.</p>
            <button id="closeModalb" onClick={closeModal}>
              <a href="entry.html">Продолжить</a>
            </button>
          </div>
        </div>

        <div className="page">
          <p>Готовить просто</p>
          <p><i>вместе с Kitchy!</i></p>
          <p>Не знаете что приготовить? Не знаете как? Мы решим вашу проблему!</p>
          <p>Kitchy - сайт с востребованными рецептами. С нами Вас ожидает полноценный и бесплатный функционал.</p>
          <p>Выбирайте Kitchy. Выбирайте нас</p>
          <div className="all_top_div">
            <div className="top_div"
              onClick={() => setSelectedRecipe(topRecipes[0]) }>
              {topRecipes[0] && (
                <>
                  <img src={topRecipes[0].image} alt={topRecipes[0].name} />
                  <p>{topRecipes[0].name}</p>
                </>
              )}
            </div>
            <div className="top_div"
              onClick={() => setSelectedRecipe(topRecipes[1])}>
              {topRecipes[1] && (
                <>
                  <img src={topRecipes[1].image} alt={topRecipes[1].name} />
                  <p>{topRecipes[1].name}</p>
                </>
              )}
            </div>
            <div className="top_div"
              onClick={() => setSelectedRecipe(topRecipes[2])}>
              {topRecipes[2] && (
                <>
                  <img src={topRecipes[2].image} alt={topRecipes[2].name} />
                  <p>{topRecipes[2].name}</p>
                </>
              )}
            </div>
          </div>
          <p>Популярные рецепты</p>
        </div>
      </div>
    </>
  )
}
