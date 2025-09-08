import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Settings } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function Header() {
  const { state, dispatch } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
    navigate('/');
  };

  const cartItemsCount = state.cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-orange-600">
            FoodieApp
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {state.user ? (
              <>
                {state.user.role === 'admin' ? (
                  <>
                    <Link to="/admin" className="text-gray-700 hover:text-orange-600 transition-colors">
                      Dashboard
                    </Link>
                    <Link to="/admin/menu" className="text-gray-700 hover:text-orange-600 transition-colors">
                      Manage Menu
                    </Link>
                    <Link to="/admin/orders" className="text-gray-700 hover:text-orange-600 transition-colors">
                      Orders
                    </Link>
                  </>
                ) : (
                  <>
                    <Link to="/menu" className="text-gray-700 hover:text-orange-600 transition-colors">
                      Menu
                    </Link>
                    <Link to="/cart" className="text-gray-700 hover:text-orange-600 transition-colors relative">
                      <ShoppingCart className="w-5 h-5" />
                      {cartItemsCount > 0 && (
                        <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                          {cartItemsCount}
                        </span>
                      )}
                    </Link>
                  </>
                )}
              </>
            ) : (
              <>
                <Link to="/menu" className="text-gray-700 hover:text-orange-600 transition-colors">
                  Menu
                </Link>
                <Link to="/login" className="text-gray-700 hover:text-orange-600 transition-colors">
                  Login
                </Link>
              </>
            )}
          </nav>

          <div className="flex items-center space-x-4">
            {state.user && (
              <div className="flex items-center space-x-2">
                <User className="w-5 h-5 text-gray-600" />
                <span className="text-sm text-gray-700">{state.user.name}</span>
                <button
                  onClick={handleLogout}
                  className="text-gray-600 hover:text-orange-600 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}