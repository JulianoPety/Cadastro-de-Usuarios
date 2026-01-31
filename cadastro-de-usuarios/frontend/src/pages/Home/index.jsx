import { useEffect, useState, useRef } from 'react'
import './style.scss'
import api from '../../services/api'
import Trash from '../../assets/trash'

function Home() {
  const [users, setUsers] = useState([])

  const inputName = useRef()
  const inputSurname = useRef()
  const inputEmail = useRef()

  async function getUsers() {
    const usersFromApi = await api.get('/api/users')

    setUsers(usersFromApi.data)
  }

  async function createUsers() {
    await api.post('/api/users', {
      name: inputName.current.value,
      surname: inputSurname.current.value,
      email: inputEmail.current.value
    })

    getUsers()

  }
  async function deleteUsers(id) {
    await api.delete(`/api/users/${id}`)

    getUsers()
  }

  useEffect(() => {
    getUsers()
  }, [])

  return (
    <>
      <div className='header'>
        <div className='text'><h1>Usuários</h1></div>
      </div>

      <div className='container'>

        <form>
          <input placeholder='Nome' type="text" name="nome" ref={inputName} />
          <input placeholder='Sobrenome' type="text" name="sobrenome" ref={inputSurname} />
          <input placeholder='Email' type="email" name="email" ref={inputEmail} />
          <button type='button' onClick={createUsers}>Cadastrar</button>
        </form>

        {users.map(user => (
          <div className="cardcontainer">
            <div key={user.id} className='card'>
              <p>Nome: <span>{user.name}</span></p>
              <p>Sobrenome: <span>{user.surname}</span></p>
              <p>Email: <span>{user.email}</span></p>
            </div>
            <button onClick={() => deleteUsers(user.id)}>
              <Trash />
            </button>
          </div>
        ))}

      </div>
    </>
  )
}

export default Home
