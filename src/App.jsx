import { useEffect, useState } from 'react'
import './App.css'
import UsersTable from './components/UsersTable'
import SearchBox from './components/SearchBox';
import useDebounce from './hooks/useDebounce';
import FilterCreate from './components/FilterCreate';

function App() {
  const [users, setUsers] = useState([]);
  const [allUsers, setAllUsers] = useState([])

  const [search, setSearch] = useState("");
  const debounceSearch = useDebounce(search, 500);

  const [department, setDepartment] = useState("")
  const [role, setRole] = useState("")

  useEffect(() => {
    async function getUsers() {
      const res = await fetch(`${import.meta.env.VITE_BASE_URL}/users`);
      const data = await res.json();
      setUsers(data)
      setAllUsers(data)
    }

    getUsers()
  }, [])

  useEffect(() => {
    if (!debounceSearch?.trim()) {
      setUsers(allUsers)

      return;
    }

    fetch(`${import.meta.env.VITE_BASE_URL}/users/search?q=${encodeURIComponent(debounceSearch)}`)
      .then(res => res.json())
      .then(data => {
        setUsers(data)
      })
  }, [debounceSearch, allUsers]);


  const filteredUsers = users.users?.filter(user => {
    const departmentMatch = department ? user.company?.department == department : true;
    const roleMatch = role ? user.role == role : true;
    return departmentMatch && roleMatch
  })

  return (
    <>
      <div className="header">
        <SearchBox inputType='text' inputValue={search} onChange={setSearch} />
        <FilterCreate
          users={allUsers}
          department={department}
          role={role}
          onDepartmentChange={setDepartment}
          onRoleChange={setRole}
        />
      </div>

      <UsersTable users={filteredUsers} />

    </>
  )
}

export default App
