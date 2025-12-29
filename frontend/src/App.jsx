
import './App.css'
import Login from './component/auth/login'
import Signup from './component/auth/signup.JSX'

import Routers from './routes/Routers'


function App() {
  

  return (
   <>
    <div className="border 2 border-grey-500 p-2 mt-10 text-center text-xl font-bold uppercase">
      welcome to react app i am starting to bulid a login/signup page useing react js telwind css  for frontend and php for backend
    </div>
    <div>
    <Routers/>
    
    </div>
   </>
  )
}

export default App
