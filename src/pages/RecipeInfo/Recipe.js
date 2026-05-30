import { useState, useRef } from 'react';
import './Recipe.css';

export default function Recipe({ recipe, onBack }) {
  const [FavClicked, setFavClicked] = useState(false);
  const [LikeClicked, setLikeClicked] = useState(false);
  const [SendClicked, setSendClicked] = useState(false);
  const [commentSended, setCommentSended] = useState('');
  const [comments, setComments] = useState([
    { id: 1, name: "Анна", text: "Отличный рецепт! Всё очень вкусно получилось!" },
    { id: 2, name: "Михаил", text: "Спасибо за рецепт, готовил уже 3 раза" },
    { id: 3, name: "Екатерина", text: "Быстро и просто. Рекомендую!" }
  ]);
  const [newComment, setNewComment] = useState('');

    const targetRef = useRef(null);

    const getCurrentUsername = () => {
        const currentUser = localStorage.getItem('currentUser');
        if (currentUser) {
            const user = JSON.parse(currentUser);
            return user.username;  // возвращает логин
        }
        return null;  // пользователь не авторизован
    };

  const ClickFav = () => setFavClicked(!FavClicked);

  const ClickLike = () => {
    if (LikeClicked) {
      recipe.likes -= 1;
    } else {
      recipe.likes += 1;
    }
    setLikeClicked(!LikeClicked);
  };

  const ClickComment = () => {
    if (targetRef.current) {
      targetRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const ClickSend = () => {
    if (newComment.trim() === '') return;
    const username = getCurrentUsername(); /* Получение логина пользователя */
    const displayName = username || "Гость";
    const newCommentObj = {
      id: comments.length + 1,
      name: displayName,
      text: newComment
    };

    setComments([...comments, newCommentObj]);
    setNewComment('');
    setCommentSended("Отзыв отправлен!");
    setSendClicked(true);

    setTimeout(() => {
      setCommentSended('');
      setSendClicked(false);
    }, 3000);
  };

  if (!recipe) {
    return <div className="not-found">Рецепт не найден</div>;
  }

  return (
    <div className="Page">
      <div className="page-content">
        <main className="recipe-info">
          <div className="recipe-card">
            {/* Кнопка назад */}
            <button className="back-button" onClick={onBack}>
              Назад
            </button>

            {/* Верхняя часть: картинка и описание */}
            <div className="recipe-desc">
              <div className="recipe-card-with-buttons">
                <img className="image-card" src={recipe.image} alt={recipe.name} />
                <div className="buttons-card">
                  <nav className="nav-card">
                    <button className="button-card" onClick={ClickFav}>
                    </button>
                    <button className="button-card" onClick={ClickLike}>
                      <svg
                        fill={LikeClicked ? "#FDA100" : "none"}
                        stroke="#FDA100"
                        strokeWidth="1.5"
                        viewBox="0 0 24 24"
                      >
                        <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                      </svg>
                    </button>
                    <p className="likes-count">
                      <p className="p-recipe-likes">{recipe.likes}</p>
                    </p>
                    <button className="button-card-comment" onClick={ClickComment}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="#FDA100" strokeWidth="1.5">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                      </svg>
                    </button>
                  </nav>
                </div>
              </div>

              <div className="text-desc">
                <h1 className="recipe-name">{recipe.name}</h1>
                <p className="recipe-d1">Категория: {recipe.category}</p>
                <p className="recipe-d2">Вкусный и простой рецепт для всей семьи!</p>
              </div>
            </div>

            {/* Питательная ценность */}
            <div className="recipe-nutr-value">
              <div>
                <h1 className="h-recipe">Калорийность</h1>
                <p className="p-recipe">245 Ккал</p>
              </div>
              <div>
                <h1 className="h-recipe">Белки</h1>
                <p className="p-recipe">12 г</p>
              </div>
              <div>
                <h1 className="h-recipe">Жиры</h1>
                <p className="p-recipe">8 г</p>
              </div>
              <div>
                <h1 className="h-recipe">Углеводы</h1>
                <p className="p-recipe">30 г</p>
              </div>
            </div>

            {/* Ингредиенты */}
            <div className="recipe-ingredients">
              <div className="div-h-ingredients">
                <h1 className="h-ingredients">Ингредиенты</h1>
              </div>
              <div className="ingredients-desc">
                <div className="ingredients-name">
                  {recipe.ingredients.map((ing, idx) => (
                    <p key={idx} className="p-recipe-ingredient">• {ing}</p>
                  ))}
                </div>
              </div>
            </div>

            {/* Шаги приготовления */}
            <div className="recipe-steps">
              <div className="div-h-steps">
                <h1 className="h-steps">Рецепт</h1>
              </div>
              <div className="steps-desc">
                <div className="steps">
                  {recipe.steps.map((step, idx) => (
                    <p key={idx} className="p-recipe-step">{idx + 1}. {step}</p>
                  ))}
                </div>
              </div>
            </div>

            {/* Поздравление */}
            <h1 className="h-congrats">Блюдо готово!</h1>
            <p className="p-congrats">Поделитесь своим мнением с другими</p>

            {/* Форма отправки комментария */}
            <div ref={targetRef} className="recipe-your-comment">
              <p className="h-comment">Ваш отзыв:</p>
              <textarea
                className="comment-input"
                maxLength="300"
                placeholder="Введите текст..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                disabled={SendClicked}
              />
              <div className="send-comment">
                <button className="button-comment" onClick={ClickSend} disabled={SendClicked}>
                  Отправить
                </button>
                <p className="p-send">{commentSended}</p>
              </div>
            </div>

            {/* Все отзывы */}
            <p className="p-all-comments">Все отзывы</p>
            <div className="recipe-comments">
              {comments.map((comment) => (
                <div key={comment.id} className="comment">
                  <p className="h-comment">{comment.name}:</p>
                  <p className="p-comment">{comment.text}</p>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}