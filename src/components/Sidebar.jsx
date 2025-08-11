
import { useState } from 'react';
import { NavLink } from 'react-router-dom';

import { BsCardChecklist, BsPlusSquare, BsTag, BsChevronDown,  } from "react-icons/bs";

const Sidebar = ({ categories = [] }) => {
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);


  const getNavLinkClass = ({ isActive }) => {
    return isActive
      ? 'flex items-center p-3 text-black hover:text-white mt-5 space-x-5  rounded-lg shadow-md  hover:bg-gray-100  font-semibold py-2 px-4 border border-gray-400 rounded shadow'
      : 'flex items-center p-3 text-black rounded-lg   hover:text-white transition-all duration-200  hover:bg-gray-100 text-gray-800 font-semibold py-2 px-4 border border-gray-400 rounded shadow';
  };

  return (
    <aside className="w-64  bg-[#b9d6ea]">
      <div className="h-full px-3 py-4 overflow-y-auto">
        
      
        <ul className="space-y-2 font-medium ">
          <li>
            <NavLink to="/" className={getNavLinkClass} end>
              <BsCardChecklist className="w-5 h-5  text-gray-400" />
              <span className="ml-3">All Products</span>
            </NavLink>
          </li>
        

          <li>
            <button
              type="button"
              className="flex items-center w-full p-3 mb-5 text-base mt-5 hover:bg-gray-700 hover:text-white transition-all duration-200 hover:bg-gray-100 text-gray-800 font-semibold py-2 px-4 border border-gray-400 rounded shadow"
              onClick={() => setIsCategoryOpen(!isCategoryOpen)}
            >
              <BsTag className="w-5 h-5 text-gray-400 group-hover:text-gray-300 " />
              <span className="flex-1 ml-3 text-left whitespace-nowrap">Categories</span>
              <BsChevronDown className={`w-4 h-4 transition-transform duration-200 ${isCategoryOpen ? 'rotate-180' : ''}`} />
            </button>
            {isCategoryOpen && (
              <ul className="py-2 space-y-1 pl-4">
                {categories.map((category) => (
                  <li key={category.slug}>
                    <NavLink
                      to={`/category/${category.slug}`}
                      className="flex catgories items-center w-full p-1 text-lg text-black rounded-lg hover:bg-gray-700 hover:text-white transition-all duration-200 "
                    >
                      <div className="w-1.5 h-1.5 bg-gray-500 rounded-full mr-3"></div>
                      {category.name}
                    </NavLink>
                  </li>
                  
                ))}
              </ul>
            )}
          </li>
          <li>
            <NavLink to="/add-product" className={getNavLinkClass}>
              <BsPlusSquare className="w-5 h-5" />
              <span className="ml-3">Add Product</span>
            </NavLink>
          </li>
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;