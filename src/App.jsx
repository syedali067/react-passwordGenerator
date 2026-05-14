import { useState , useCallback,useEffect,useRef, use} from 'react'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false);
  const[charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState('');
  const passwordRef = useRef(null);

  const generatePassword = useCallback(() => {
    let password = '';
    let chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (numberAllowed) {
      chars += '0123456789';
    }
    if (charAllowed) {
      chars += '!@#$%^&*()-+';
    }
    
    for (let i = 1; i <= length; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length + 1));
    }
    setPassword(password);
  }, [length, numberAllowed, charAllowed, setPassword]);

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(() => {
    generatePassword();
  }, [length, numberAllowed, charAllowed, generatePassword]);

  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8
       text-orange-500 bg-gray-800 py-4'>
        <h1 className='text-white text-center my-3'>Password Generator</h1>
        <div className="flex shadow rounded-lg
        overflow-hidden mb-4">
          <input 
          type="text"
          value={password}
          className="outline-none w-full py-1 px-3 bg-white  "
          placeholder="password"
          readOnly
          ref={passwordRef}
          />
          <button 
          onClick={copyPasswordToClipboard}
          className="bg-blue-500 hover:bg-orange-600 text-white py-0.5 px-3
          outline-none shrink-0 ">
            Copy
          </button>

        </div>
        <div className="flex items-center justify-between text-sm gap-x-2">
          <div className="flex items-center gap-x-1">   
            <input 
            type="range"
            min="8"
            max="100"
            value={length}
            onChange={(e) => setLength(e.target.value)}
            className="cursor-pointer mr-2"
            />
            <label>Length: {length}</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input 
            type="checkbox"
            defaultChecked={numberAllowed}
            id='numberInput'
            onChange={() => setNumberAllowed((prev) => !prev)}
            
            />
            <label htmlFor='numberInput'>Numbers</label>
          </div>
          <div className="flex items-center">
            <input 
            type="checkbox"
            defaultChecked={charAllowed}
            id='charInput'
            onChange={() => setCharAllowed((prev) => !prev)}
          
            />
            <label htmlFor='charInput'>Characters</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
