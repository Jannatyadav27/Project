import { SquareArrowOutUpRight } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

const Certificate = ({title, image, issueDate, link, description}) => {
  return (
    <div className={`flex justify-between border border-text1 rounded-lg p-2 pr-4 gap-x-5 items-center ${!link && 'w-max'}`}>
      <img
        src={image}
        className='w-44 h-28 rounded-md bg-orange-950'
        alt={title}
      />
      <div className='flex flex-col gap-y-2'>
        <h4 className='font-bold text-base'>{title}</h4>
        <p className='text-sm max-w-96'>
          {description}
        </p>
        <span className='text-sm'>{`Issued on: ${issueDate}`}</span>
      </div>
      {link && <Link to={link}>
        <button className='p-3 rounded-full border border-text1 flex text-sm gap-2'>
          Show Credentials <SquareArrowOutUpRight size={18} />
        </button>
      </Link>}
    </div>
  )
}

export default Certificate