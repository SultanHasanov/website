import React, { useState, useEffect } from 'react';
import { Users, Search, Eye, EyeOff, RefreshCw, TrendingUp, Bot } from 'lucide-react';

const TelegramBotsDashboard = () => {
  const [priceUsers, setPriceUsers] = useState([]);
  const [searchUsers, setSearchUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showBlurred, setShowBlurred] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    setRefreshing(true);
    try {
      const [priceResponse, searchResponse] = await Promise.all([
        fetch('https://c2e30b93457050ae.mokky.dev/users-price'),
        fetch('https://c2e30b93457050ae.mokky.dev/users-search')
      ]);

      if (!priceResponse.ok || !searchResponse.ok) {
        throw new Error('Ошибка при загрузке данных');
      }

      const priceData = await priceResponse.json();
      const searchData = await searchResponse.json();

      setPriceUsers(priceData);
      setSearchUsers(searchData);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const blurText = (text, show = false) => {
    if (show || !showBlurred) return text;
    return '•'.repeat(text?.toString().length || 0);
  };

  const StatCard = ({ title, value, icon: Icon, color, description }) => (
    <div className={`bg-white rounded-xl shadow-lg p-6 border-l-4 ${color} transform hover:scale-105 transition-transform duration-200`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
          {description && <p className="text-gray-500 text-xs mt-1">{description}</p>}
        </div>
        <div className={`p-3 rounded-full ${color.replace('border-l', 'bg').replace('-500', '-100')}`}>
          <Icon className={`w-8 h-8 ${color.replace('border-l', 'text').replace('-500', '-500')}`} />
        </div>
      </div>
    </div>
  );

  const UserCard = ({ user, botType }) => (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow duration-200 border-l-4 border-blue-500">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
            botType === 'price' ? 'bg-green-500' : 'bg-purple-500'
          }`}>
            {user.name?.charAt(0)?.toUpperCase() || '?'}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{user.name}</h3>
            <p className="text-sm text-gray-500">ID: {blurText(user.id)}</p>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-medium ${
          botType === 'price' ? 'bg-green-100 text-green-800' : 'bg-purple-100 text-purple-800'
        }`}>
          {botType === 'price' ? 'Price Bot' : 'Search Bot'}
        </div>
      </div>
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">User ID:</span>
          <span className="font-mono text-gray-900">{blurText(user.user_id)}</span>
        </div>
        {user.nickname && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Nickname:</span>
            <span className="font-mono text-blue-600">@{blurText(user.nickname)}</span>
          </div>
        )}
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">Загрузка данных...</p>
        </div>
      </div>
    );
  }

  const totalUsers = priceUsers.length + searchUsers.length;
  const uniqueUsers = new Set([
    ...priceUsers.map(u => u.user_id),
    ...searchUsers.map(u => u.user_id)
  ]).size;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Bot className="w-8 h-8 text-blue-600" />
                <h1 className="text-2xl font-bold text-gray-900">Telegram Bots Dashboard</h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowBlurred(!showBlurred)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                  showBlurred 
                    ? 'bg-red-100 text-red-700 hover:bg-red-200' 
                    : 'bg-green-100 text-green-700 hover:bg-green-200'
                }`}
              >
                {showBlurred ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                <span>{showBlurred ? 'Показать данные' : 'Скрыть данные'}</span>
              </button>
              <button
                onClick={fetchData}
                disabled={refreshing}
                className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 font-medium transition-colors"
              >
                <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
                <span>Обновить</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {error && (
          <div className="mb-8 bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
            <div className="flex">
              <div className="ml-3">
                <p className="text-red-700 font-medium">Ошибка загрузки данных</p>
                <p className="text-red-600 text-sm mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Всего регистраций"
            value={totalUsers}
            icon={Users}
            color="border-l-blue-500"
            description="Общее количество"
          />
          <StatCard
            title="Уникальные пользователи"
            value={uniqueUsers}
            icon={TrendingUp}
            color="border-l-green-500"
            description="Без дубликатов"
          />
          <StatCard
            title="Price Bot"
            value={priceUsers.length}
            icon={Search}
            color="border-l-green-500"
            description="Пользователи Price Bot"
          />
          <StatCard
            title="Search Bot"
            value={searchUsers.length}
            icon={Bot}
            color="border-l-purple-500"
            description="Пользователи Search Bot"
          />
        </div>

        {/* Users Lists */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Price Bot Users */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                Price Bot Users
              </h2>
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                {priceUsers.length} пользователей
              </span>
            </div>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {priceUsers.length > 0 ? (
                priceUsers.map((user) => (
                  <UserCard key={`price-${user.id}`} user={user} botType="price" />
                ))
              ) : (
                <div className="text-center py-8">
                  <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">Пока нет пользователей</p>
                </div>
              )}
            </div>
          </div>

          {/* Search Bot Users */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center">
                <div className="w-3 h-3 bg-purple-500 rounded-full mr-3"></div>
                Search Bot Users
              </h2>
              <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                {searchUsers.length} пользователей
              </span>
            </div>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {searchUsers.length > 0 ? (
                searchUsers.map((user) => (
                  <UserCard key={`search-${user.id}`} user={user} botType="search" />
                ))
              ) : (
                <div className="text-center py-8">
                  <Search className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">Пока нет пользователей</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TelegramBotsDashboard;