// Test.js
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import InstagramEmbed from './InstagramEmbed';

function Test() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-white shadow-lg">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between items-center py-4">
              <Link to="/" className="text-2xl font-bold text-indigo-600">
                Blogger Assistant
              </Link>
              <Link
                to="/create"
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Создать карточку
              </Link>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/create" element={<CreateCard />} />
          <Route path="/card/:id" element={<CardDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

function HomePage() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCards();
  }, []);

  const fetchCards = async () => {
    try {
      const response = await fetch('https://827c84818bda0181.mokky.dev/cards');
      const data = await response.json();
      setCards(data);
    } catch (error) {
      console.error('Error fetching cards:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Мои карточки товаров</h1>
      
      {cards.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Пока нет созданных карточек</p>
          <Link
            to="/create"
            className="inline-block mt-4 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700"
          >
            Создать первую карточку
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
          {cards.map((card) => (
            <div
              key={card.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow flex flex-col h-full"
            >
              {/* Instagram embed с фиксированной высотой */}
              <div className="flex-shrink-0">
                <InstagramEmbed html={card.instagramEmbed} compact={true} />
              </div>
              
              {/* Описание товара - ограничиваем высоту */}
              <div className="p-4 flex-grow flex flex-col">
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">Описание товара</h3>
                <p className="text-gray-600 text-xs leading-relaxed flex-grow overflow-hidden">
                  {card.description.length > 100 
                    ? `${card.description.substring(0, 100)}...` 
                    : card.description
                  }
                </p>
                
                {/* Кнопка для перехода к деталям */}
                <div className="mt-4 pt-2 border-t border-gray-100">
                  <Link
                    to={`/card/${card.id}`}
                    className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                  >
                    Подробнее →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function CreateCard() {
  const [instagramEmbed, setInstagramEmbed] = useState('');
  const [description, setDescription] = useState('');
  const [productLink, setProductLink] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('https://827c84818bda0181.mokky.dev/cards', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          instagramEmbed,
          description,
          productLink,
          createdAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error('Ошибка при создании карточки');
      }

      // Очищаем форму после успешного создания
      setInstagramEmbed('');
      setDescription('');
      setProductLink('');
      
      alert('Карточка успешно создана!');

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Создать новую карточку</h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Форма слева */}
        <div className={`${instagramEmbed ? 'lg:w-1/2' : 'w-full'}`}>
          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                {error}
              </div>
            )}

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Код embed из Instagram
              </label>
              <textarea
                value={instagramEmbed}
                onChange={(e) => setInstagramEmbed(e.target.value)}
                placeholder="Вставьте код embed из Instagram здесь..."
                className="w-full h-32 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Описание товара
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Опишите ваш товар здесь..."
                className="w-full h-32 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ссылка на товар
              </label>
              <input
                type="url"
                value={productLink}
                onChange={(e) => setProductLink(e.target.value)}
                placeholder="https://example.com/product"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>

            <div className="flex justify-end space-x-4">
              <Link
                to="/"
                className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Отмена
              </Link>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50"
              >
                {loading ? 'Создание...' : 'Создать карточку'}
              </button>
            </div>
          </form>
        </div>

        {/* Превью справа - показывается только при наличии embed кода */}
       {instagramEmbed && (
  <div className="lg:w-1/2 ">
    <div className="bg-white p-6 rounded-lg shadow-md sticky top-4">
      <div className="max-h-90 overflow-hidden rounded-lg">
        <InstagramEmbed html={instagramEmbed} compact={false} />
      </div>
      <div className="mt-6">
        <h3 className="font-semibold text-gray-900 mb-2">Описание товара</h3>
        <p className="text-gray-700 text-sm leading-relaxed">
          {description || 'Описание появится здесь после ввода'}
        </p>
        {productLink && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <a
              href={productLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 hover:text-indigo-800 underline text-sm"
            >
              Перейти к товару →
            </a>
          </div>
        )}
      </div>
    </div>
  </div>
)}

      </div>
    </div>
  );
}

function CardDetail() {
  const [card, setCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {
    fetchCard();
  }, [id]);

  const fetchCard = async () => {
    try {
      const response = await fetch(`https://827c84818bda0181.mokky.dev/cards/${id}`);
      const data = await response.json();
      setCard(data);
    } catch (error) {
      console.error('Error fetching card:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      </div>
    );
  }

  if (!card) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Карточка не найдена</h1>
          <Link to="/" className="text-indigo-600 hover:text-indigo-800">
            Вернуться на главную
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link
        to="/"
        className="inline-flex items-center text-indigo-600 hover:text-indigo-800 mb-6"
      >
        ← Назад к списку
      </Link>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6 flex justify-center w-full">
          <InstagramEmbed html={card.instagramEmbed} compact={false} />
        </div>

        <div className="p-6 border-t">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Описание товара</h2>
          <p className="text-gray-700 whitespace-pre-line mb-6">{card.description}</p>

          {card.productLink && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Ссылка на товар</h3>
              <a
                href={card.productLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Перейти к покупке
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Хук useParams для получения параметров из URL
function useParams() {
  // В реальном приложении используйте react-router-dom
  // Это упрощенная версия для демонстрации
  const pathname = window.location.pathname;
  const match = pathname.match(/\/card\/(.+)/);
  return { id: match ? match[1] : null };
}

export default Test;