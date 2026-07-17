import { useState } from 'react';

export const useExpenses = () => {
  const [expenses, setExpenses] = useState([]);

  const fetchExpenses = async () => {
    try {
      // Simulate API call with mock data
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockData = [
        { id: 1, title: "Groceries", amount: 500, category: "Food" },
        { id: 2, title: "Bus Pass", amount: 200, category: "Transport" },
        { id: 3, title: "New Phone", amount: 15000, category: "Shopping" },
        { id: 4, title: "Electricity Bill", amount: 1200, category: "Bills" },
        { id: 5, title: "Dinner Out", amount: 800, category: "Food" }
      ];
      
      setExpenses(mockData);
      return mockData;
    } catch (error) {
      throw new Error("Failed to fetch expenses");
    }
  };

  const addExpense = async (expenseData) => {
    try {
      // Simulate API POST
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newExpense = {
        id: Date.now(),
        ...expenseData,
        amount: Number(expenseData.amount)
      };
      
      setExpenses(prev => [...prev, newExpense]);
      return newExpense;
    } catch (error) {
      throw new Error("Failed to add expense");
    }
  };

  const deleteExpense = async (id) => {
    try {
      // Simulate API DELETE
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setExpenses(prev => prev.filter(item => item.id !== id));
    } catch (error) {
      throw new Error("Failed to delete expense");
    }
  };

  return {
    expenses,
    setExpenses,
    fetchExpenses,
    addExpense,
    deleteExpense
  };
};

export default useExpenses;