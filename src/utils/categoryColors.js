export const getCategoryColor = (category) => {
  const colors = {
    Food: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    Transport: 'bg-sky-100 text-sky-700 border-sky-200',
    Shopping: 'bg-purple-100 text-purple-700 border-purple-200',
    Bills: 'bg-rose-100 text-rose-700 border-rose-200',
    Entertainment: 'bg-amber-100 text-amber-700 border-amber-200',
    Health: 'bg-pink-100 text-pink-700 border-pink-200',
    Education: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  };
  return colors[category] || 'bg-gray-100 text-gray-700 border-gray-200';
};

export default getCategoryColor;