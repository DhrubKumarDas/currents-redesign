import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: 'AIzaSyBFvbDQ_VOz5_e3ce9OMy_XeYXC6j_N2ik',
  authDomain: 'current-redesign.firebaseapp.com',
  projectId: 'current-redesign',
  storageBucket: 'current-redesign.firebasestorage.app',
  messagingSenderId: '692645006320',
  appId: '1:692645006320:web:7107fcd425031262622b35',
}

export const auth = getAuth(initializeApp(firebaseConfig))