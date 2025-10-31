import React from 'react';

const CategoryFilter = ({ categories, selectedCategory, onCategoryChange }) => {
  const getCategoryStyles = (category) => {
    const isSelected = selectedCategory === category.id;
    const baseStyles = "flex cursor-pointer items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ease-out hover:scale-105";
    
    if (isSelected) {
      return `${baseStyles} bg-blue-200 text-blue-800 shadow-md border border-blue-300 scale-105`;
    }
    
    return `${baseStyles} bg-white text-gray-600 hover:bg-blue-50 hover:text-blue-700 border border-gray-200 hover:shadow-md`;
  };

  return (
    <div className="flex flex-wrap gap-3">
      {categories.map(category => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.id)}
          className={getCategoryStyles(category)}
        >
          <span className="text-lg">{category.icon}</span>
          <span>{category.name}</span>
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
