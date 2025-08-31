import React from 'react'
import new_collection from '../Assets/new_collections'
import Item from '../Item/Item'

export default function NewCollections() {
  return (
    <div className="flex flex-col items-center gap-3 mb-10 px-4">
      {/* Title */}
      <h1 className="mt-5 text-gray-900 text-3xl sm:text-4xl md:text-5xl font-semibold text-center">
        NEW COLLECTIONS
      </h1>

      {/* Divider */}
      <hr className="w-32 sm:w-48 h-1.5 rounded-xl bg-gray-800" />

      {/* Collections Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-12">
        {new_collection.map((item, i) => (
          <Item
            key={i}
            id={item.id}
            name={item.name}
            image={item.image}
            new_price={item.new_price}
            old_price={item.old_price}
          />
        ))}
      </div>
    </div>
  )
}
