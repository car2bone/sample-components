import './App.css'
import { Card, CardBody, CardFooter } from './compoents/card/Card'
import Input from './compoents/input/Input'
import Button from './compoents/button/Button'
import React from 'react'
import Pin from './compoents/input/Pin'
import FloatingInput from './compoents/input/floatinginput'
import MaterialStyleInput from './compoents/input/MaterialStyleInput'

function App() {
  const handleSubmit = (pin: string) => {
    // handle api request here but I'm console logging it
    console.log(pin)
  }
  return (
    <>
      <Card>
        hello there
        <form className="max-w-sm mx-auto rounded-lg shadow-xl overflow-hidden p-6 space-y-10">
          Input
          <Input
            required={true}
            name='username'
            id="username"
            type="text"
            styles=""
            label='User name' />
          <hr />
          floatinginput
          <FloatingInput
            variant="outlined"
            label="Email"
            id="email"
            styles="mb-4"
          />
          <FloatingInput
            variant="filled"
            label="Password"
            id="password"
            styles="mb-4"
          />
          <FloatingInput
            variant="standard"
            label="Username"
            id="username"
            styles="mb-4"
          />
          <hr />
          materialinput
          <MaterialStyleInput
            variant="outlined"
            label="Email"
            id="email"
          />
          <MaterialStyleInput
            variant="filled"
            label="Password"
            id="password"
          />
          <MaterialStyleInput
            variant="standard"
            label="Username"
            id="username"
          />
          <Button
            styles="bg-red-600 font-semibold text-white w-full py-2 hover:text-slate-400 transition-colors duration-100  rounded-sm my-3"
            type='submit'
            title='Submit'
          >
            Submit
          </Button>
          <button className="bg-red-600 font-semibold text-white w-full py-2 hover:text-slate-400 transition-colors duration-100  rounded-sm my-3">
            Submit
          </button>
        </form>
        <Pin length={6} onComplete={handleSubmit} />
        <CardBody>
          <div>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde dolor
            perferendis omnis odio odit mollitia voluptas libero iste voluptatibus
            dignissimos. Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            Architecto placeat reprehenderit ut consequuntur laudantium! Lorem
            ipsum dolor sit amet,
          </div>
          <CardFooter>
            <Button
              styles="bg-red-600 font-semibold text-white w-full py-2 hover:text-slate-400 transition-colors duration-100  rounded-sm my-3"
              type='submit'
              title='Submit'
            >
              Submit
            </Button>
            <button className="bg-red-600 font-semibold text-white w-full py-2 hover:text-slate-400 transition-colors duration-100  rounded-sm my-3">
              Submit
            </button>
          </CardFooter>
        </CardBody>
        <form className="max-w-sm mx-auto rounded-lg shadow-xl overflow-hidden p-6 space-y-10">
          <div className="relative text-left border-b-2 focus-within:border-blue-500">
            <input type="email" name="email" placeholder=" " className="block w-full appearance-none focus:outline-none bg-transparent" />
            <label htmlFor="email" className="absolute top-0 -z-1 duration-300 origin-0">Email</label>
          </div>
        </form>
      </Card>
    </>
  )
}

export default App
