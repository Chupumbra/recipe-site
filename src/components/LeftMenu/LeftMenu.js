import { useState } from 'react';

import recipes from '../../data/recipes.json'  // импорт бд с рецептами
import './LeftMenu.css';

export default function Recipe({ selectedCategory, setSelectedCategory }) {

  return (
	<>
	  <div className='leftMenu'>
		<p className='menu-title'>МЕНЮ</p>
		<button className={`leftMenuBut ${selectedCategory === 'все' ? 'active' : ''}`}
		onClick={() => setSelectedCategory('все')}
		>Все</button>
		<button className={`leftMenuBut ${selectedCategory === 'завтрак' ? 'active' : ''}`}
		onClick={() => setSelectedCategory('завтрак')}
		>Завтрак</button>
		<button className={`leftMenuBut ${selectedCategory === 'обед' ? 'active' : ''}`}
		onClick={() => setSelectedCategory('обед')}
		>Обед</button>
		<button className={`leftMenuBut ${selectedCategory === 'ужин' ? 'active' : ''}`}
		onClick={() => setSelectedCategory('ужин')}
		>Ужин</button>
		<button className={`leftMenuBut ${selectedCategory === 'салаты' ? 'active' : ''}`}
		onClick={() => setSelectedCategory('салаты')}
		>Салаты</button>
		<button className={`leftMenuBut ${selectedCategory === 'десерты' ? 'active' : ''}`}
		onClick={() => setSelectedCategory('десерты')}
		>Десерты</button>
		{/* <button className='leftMenuBut'>Супы</button>
		<button className='leftMenuBut'>Выпечка</button> */}
	  </div>
	</>
  );
}
		