import React from 'react';
import categories from '../assets/categories';
import { useAppContext } from '../context/AppContext';

function Categories() {
  const {navigate} = useAppContext();
  return (
    <div className='mt-16 mb-16'>
      <p className='text-2xl font-medium mb-6'>Categories</p>
      <div className='grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4'>
        {categories.map((category, index) => (
          <div
            key={index}
            className='group cursor-pointer py-4 px-3 gap-2 flex flex-col items-center justify-center rounded-lg min-h-[80px]'
            style={{ background: category.color }}
            onClick={()=>{
              navigate(`/products/${category.path.toLowerCase()}`);
              scrollTo(0,0);
            }}
          >
            <img
              src={category.image}
              alt={category.name}
              className='w-20 h-20 object-contain group-hover:scale-110 transition-all duration-300'
            />
            <p className='text-xs font-normal'>{category.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;
