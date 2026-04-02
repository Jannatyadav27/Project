import React from 'react'
import Card from './Card';

const Section = ({ title, children }) => (
  <Card className="mb-6 px-3 py-4 ">
    <div className="border-b-2 pb-2">
      <h3 className="text-2xl font-bold">{title}</h3>
    </div>
    <div className='pt-2 font-medium'>
      {children}
    </div>
  </Card>
);

export default Section