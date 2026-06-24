import { useState } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [data, setData] = useState([]);
  const [display, setDisplay] = useState('');
  const [btnEdit, setBtnEdit] = useState(false);
  const [editId, setEditId] = useState(null);

  // Save data
  function savData() {
    if (display.trim() === '') return;
    setData([...data, { text: display, completed: false }]);
    setDisplay('');
  }

  // Delete
  function del(index) {
    setData(data.filter((_, i) => i !== index));
  }

  // Edit
  function edit(index) {
    setBtnEdit(true);
    setDisplay(data[index].text);
    setEditId(index);
  }

  // Update edited data
  function editForm() {
    let temp = [...data];
    temp[editId].text = display;
    setData(temp);
    setDisplay('');
    setBtnEdit(false);
  }

  // Toggle checkbox
  function toggleCheck(index) {
    let temp = [...data];
    temp[index].completed = !temp[index].completed;
    setData(temp);
  }

  return (
    <div>
      <h1 className='text-center'>Input Event Handle</h1>

      <div className='container'>
        <div className='d-flex justify-content-center'>
          <div className='d-flex w-50 my-3'>
            <input
              type="text"
              className='form-control w-75'
              value={display}
              onChange={(e) => setDisplay(e.target.value)}
            />

            <div className='w-25' id='btn'>
              {btnEdit ? (
                <button className='btn btn-primary' onClick={editForm}>
                  Edit
                </button>
              ) : (
                <button className='btn btn-primary' onClick={savData}>
                  Save
                </button>
              )}
            </div>
          </div>
        </div>

        <table className="table table-dark table-striped">
          <thead>
            <tr>
              <th>Number</th>
              <th>Work</th>
              <th>Remove</th>
              <th>Edit</th>
              <th>Box</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item, index) => (
              <tr key={index}>
                <th>{index + 1}</th>

                <td
                  style={{
                    textDecoration: item.completed ? "line-through" : "none"
                  }}
                >
                  {item.text}
                </td>

                <td>
                  <button
                    className='btn btn-danger'
                    onClick={() => del(index)}
                  >
                    Remove
                  </button>
                </td>

                <td>
                  <button
                    className='btn btn-primary'
                    onClick={() => edit(index)}
                  >
                    Edit
                  </button>
                </td>

                <td>
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => toggleCheck(index)}
                  />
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