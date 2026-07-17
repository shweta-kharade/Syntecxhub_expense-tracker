import React, { useState, useEffect, useMemo } from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseSummary from './components/ExpenseSummary';
import ExpenseList from './components/ExpenseList';
import SearchBar from './components/SearchBar';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { useExpenses } from './hooks';
import './styles/animations.css';

const App = () => {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const {
    expenses,
    setExpenses,
    addExpense,
    deleteExpense,
    fetchExpenses
  } = useExpenses();

  useEffect(() => {
    const loadExpenses = async () => {
      setLoading(true);
      try {
        await fetchExpenses();
      } catch (err) {
        setError("Failed to fetch expenses");
      } finally {
        setLoading(false);
      }
    };
    loadExpenses();
  }, []);

  const totalExpense = useMemo(() => {
    return expenses.reduce((sum, item) => {
      return sum + Number(item.amount);
    }, 0);
  }, [expenses]);

  const filteredExpenses = useMemo(() => {
    if (!search) return expenses;
    return expenses.filter(item => 
      item.title?.toLowerCase().includes(search.toLowerCase()) ||
      item.category?.toLowerCase().includes(search.toLowerCase())
    );
  }, [expenses, search]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={fetchExpenses} />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-4 relative overflow-hidden">
      {/* Animated Background Orbs */}
      <div className="absolute top-20 left-20 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
      <div className="absolute top-40 right-20 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block backdrop-blur-xl bg-white/5 rounded-2xl px-8 py-4 border border-white/10">
            <h1 className="text-4xl font-bold text-white mb-1">
              Expense Tracker
            </h1>
            <p className="text-white/50">Keep track of your daily expenses</p>
          </div>
        </div>

        {/* Main Card */}
        <div className="backdrop-blur-xl bg-white/5 rounded-2xl shadow-2xl p-6 md:p-8 border border-white/10">
          <ExpenseSummary totalExpense={totalExpense} count={expenses.length} />
          
          <ExpenseForm onAddExpense={addExpense} />
          
          <SearchBar search={search} setSearch={setSearch} />
          
          <ExpenseList 
            expenses={filteredExpenses} 
            onDeleteExpense={deleteExpense}
          />
        </div>

       
      </div>
    </div>
  );
};

export default App;