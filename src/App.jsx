import "./App.css";

const users = [
  { id: 1, first: "Emily", last: "Johnson", age: 29, gender: "female", email: "emily.johnson@dummyjson.com" },
  { id: 2, first: "Michael", last: "Williams", age: 36, gender: "male", email: "michael.williams@dummyjson.com" },
  { id: 3, first: "Sophia", last: "Brown", age: 43, gender: "female", email: "sophia.brown@dummyjson.com" },
  { id: 4, first: "James", last: "Davis", age: 46, gender: "male", email: "james.davis@dummyjson.com" },
  { id: 5, first: "Emma", last: "Miller", age: 31, gender: "female", email: "emma.miller@dummyjson.com" },
  { id: 6, first: "Olivia", last: "Wilson", age: 23, gender: "female", email: "olivia.wilson@dummyjson.com" },
  { id: 7, first: "Alexander", last: "Jones", age: 39, gender: "male", email: "alexander.jones@dummyjson.com" },
  { id: 8, first: "Ava", last: "Taylor", age: 28, gender: "female", email: "ava.taylor@dummyjson.com" }
];

function App() {
  return (
    <div className="page">
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>FIRST NAME</th>
              <th>LAST NAME</th>
              <th>AGE</th>
              <th>GENDER</th>
              <th>EMAIL</th>
              <th>IMAGE</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.first}</td>
                <td>{user.last}</td>
                <td>{user.age}</td>
                <td>{user.gender}</td>
                <td>{user.email}</td>
                <td>
                  <div className="avatar"></div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;