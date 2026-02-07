import React, { InputHTMLAttributes } from 'react'
import { UseFormRegister } from 'react-hook-form';

type InputType = 'standard' | 'underline' | 'outline' | 'number';
interface Props extends InputHTMLAttributes<HTMLInputElement> {
  variant?: InputType;
  label: string;
  message?: string;
  styles?: string;
}

const Input: React.FC<Props> = ({
  variant = 'outlined',
  label,
  ...props }) => {
  return (
    <>
      <div className="relative text-left">
        <input type="email" name="email" placeholder=" " className={`${props.styles} block peer w-full outline-none mt-3 ps-3 p-2 bg-transparent rounded-md text-md box-border border-2 border-gray-400
                focus:border-blue-500`} />
        <label htmlFor="email" className={`${props.styles} absolute top-4 duration-300 origin-0 px-2 left-2 bg-transparent text-gray-800  transform -translate-y-2 peer-focus:-translate-y-7 perr-focus:-translate-x-2`}>Email</label>
      </div>
      <div className="relative text-left">
        <input type="email" name="email" placeholder=" " className={`${props.styles} block w-full outline-none m-2 ps-3 pt-2 bg-transparent text-md border-b-2 border-gray-400
                focus:border-blue-500`} />
        <label htmlFor="email" className="absolute top-4 duration-300 origin-0 px-2 left-4 bg-transparent text-gray-800  transform -translate-y-2">Email</label>
      </div>
      <div className=" text-left focus-within:border-blue-500">
        <label htmlFor="email" className="block py-2 px-2 left-4">Email</label>
        <input type="email" name="email" placeholder=" " className="block p-2 text-md box-border border-2 border-gray-400 rounded-md focus:outline bg-transparent" />
      </div>
      <hr className="text-green-600" />
      <div className="relative mt-6">
        <input type="email" className="peer w-full text-md leading-[2.15] bg-white rounded-md box-border border-2 border-gray-400 placeholder:text-transparent" placeholder="name" />
        <label htmlFor="email" className="absolute origin-0 leading-[2.15] peer-data-[twe-input-state-active]:-translate-y-[1.15rem] top-5 left-0 ml-1 -translate-y-3 bg-white px-1 text-sm duration-100 ease-linear peer-focus:-translate-y-8 peer-focus:px-1 peer-focus:text-sm">Emaila</label>
      </div>
      <div className="relative mt-6">
        <input type="email" className="peer w-full outline-none text-md p-2 bg-white border-b-2 border-gray-400 focus:border-blue-500 placeholder:text-transparent" placeholder="name" />
        <label htmlFor="email" className="absolute origin-0 top-5 left-0 ml-1 -translate-y-3 bg-white px-1 text-sm duration-100 ease-linear peer-focus:-translate-y-8 peer-focus:px-1 peer-focus:text-sm">Emailb</label>
      </div>
      <div className="relative mt-6">
        <input type="email2" className="peer w-full text-md p-2 bg-white rounded-md box-border border-2 border-gray-400 placeholder:text-transparent" placeholder="name" />
        <label htmlFor="email2" className="absolute text-md left-0 ml-1 -translate-y-7 bg-transparent px-1 peer-focus:text-md">Email2</label>
      </div>
      <div className="relative mb-3" data-twe-input-wrapper-init>
        <input
          type="text"
          className="peer block min-h-[auto] w-full bg-white rounded-md box-border border-2 border-gray-400 px-3 py-[0.32rem] leading-[2.15] outline-none transition-all duration-200 ease-linear focus:placeholder:opacity-100 peer-focus:text-primary data-[twe-input-state-active]:placeholder:opacity-100 motion-reduce:transition-none dark:text-neutral-200 dark:placeholder:text-neutral-200 dark:autofill:shadow-autofill dark:peer-focus:text-primary [&:not([data-twe-input-placeholder-active])]:placeholder:opacity-0"
          id="exampleFormControlInput2"
          placeholder="Form control lg" />
        <label
          htmlFor="exampleFormControlInput2"
          className="pointer-events-none absolute bg-white left-3 top-0 mb-0 max-w-[90%] origin-[0_0] truncate pt-[0.37rem] leading-[2.15] text-neutral-500 transition-all duration-200 ease-out peer-focus:-translate-y-[1.15rem] peer-focus:scale-[0.8] peer-focus:text-primary peer-data-[twe-input-state-active]:-translate-y-[1.15rem] peer-data-[twe-input-state-active]:scale-[0.8] motion-reduce:transition-none dark:text-neutral-200 dark:peer-focus:text-primary"
        >Form control lg
        </label>
      </div>
    </>
  )
}

export default Input