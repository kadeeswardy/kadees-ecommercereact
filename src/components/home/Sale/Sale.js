import React from "react";
import { Link } from "react-router-dom";

const Sale = () => {
  return (
    <div className="py-16 px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4">
        {/* Sale Item 1 - Large */}
        <div className="md:col-span-2 h-64 md:h-80 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
          <Link to="/shop">
            <img
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              src="https://images.unsplash.com/photo-1511707292413-3f1c119196d7?q=90&w=1000&auto=format&fit=crop"
              alt="iPhone Sale"
            />
          </Link>
        </div>
        
        {/* Sale Item 2 - Small */}
        <div className="h-64 md:h-80 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
          <Link to="/shop">
            <img
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=90&w=600&auto=format&fit=crop"
              alt="MacBook Sale"
            />
          </Link>
        </div>
        
        {/* Sale Item 3 - Small */}
        <div className="h-32 md:h-40 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
          <Link to="/shop">
            <img
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=90&w=600&auto=format&fit=crop"
              alt="Keyboard Sale"
            />
          </Link>
        </div>
        
        {/* Sale Item 4 - Small */}
        <div className="h-32 md:h-40 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
          <Link to="/shop">
            <img
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              src="https://images.unsplash.com/photo-1484704849700-f032a568e944?q=90&w=600&auto=format&fit=crop"
              alt="Headphones Sale"
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Sale;
