import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, onAuthStateChanged } from 'firebase/auth'
import { auth } from '../firebase'

const input = 'w-full rounded-lg border border-slate-700 bg-slate-950 p-3'

export default function Login() {
  const [isNew, setIsNew] = useState(false)
  const [error, setError] = useState('')
  const go = useNavigate()

  useEffect(() => onAuthStateChanged(auth, u => u && go('/dashboard')), [go])

  const run = action => { setError(''); action.catch(e => setError(e.code.replace('auth/', '').replaceAll('-', ' '))) }
  const submit = e => {
    e.preventDefault()
    const { email, password } = Object.fromEntries(new FormData(e.target))
    const fn = isNew ? createUserWithEmailAndPassword : signInWithEmailAndPassword
    run(fn(auth, email, password))
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <h1 className="text-center text-3xl font-bold">{isNew ? 'Create Account' : 'Access Portal'}</h1>
      <form onSubmit={submit} className="mt-8 space-y-4 rounded-xl border border-slate-700 bg-slate-900/60 p-6">
        <input name="email" type="email" required placeholder="Email" className={input} />
        <input name="password" type="password" required minLength="6" placeholder="Password" className={input} />
        {error && <p className="text-sm text-red-300">{error}</p>}
        <button className="w-full rounded-lg bg-sky-500 py-3 font-semibold text-slate-950">{isNew ? 'Sign up' : 'Log in'}</button>
        <button type="button" onClick={() => run(signInWithPopup(auth, new GoogleAuthProvider()))} className="w-full rounded-lg border border-sky-500 py-3">Continue with Google</button>
        <button type="button" onClick={() => setIsNew(!isNew)} className="w-full text-sm text-slate-400">
          {isNew ? 'Already registered? Log in' : 'Not registered yet? Sign up'}
        </button>
      </form>
    </div>
  )
}