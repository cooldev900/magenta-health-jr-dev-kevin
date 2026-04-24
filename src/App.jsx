import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [users, setUsers] = useState([]);      // stores the fetched data
  const [loading, setLoading] = useState(true); // tracks loading state
  const [error, setError] = useState(null);     // tracks errors

  useEffect(() => {

    /*
      * ❌ BROKEN — fetch is async, users holds a Promise not the data
      *
      * const users = fetch('https://jsonplaceholder.typicode.com/users')
      *   .then(response => response.json());
      *
      * users.forEach(user => {   ← can't call .forEach() on a Promise
      *   console.log(user.name)
      * });
      *
      * 💡 FIX: .forEach() must live inside .then() or after await,
      *         that's when the actual data is available.
    */

    // ✅ FIXED
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []); // empty [] = runs once on mount


  return (
    <>
      {loading && <div>Loading...</div>}
      {error && <div>{error}</div>}
      {!loading && !error && (
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, i) => (
              <tr key={user.id}>  {/* ✅ unique id, not index */}
                <td>{i + 1}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}

export default App
