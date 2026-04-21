"use client";
import React, { useState, useEffect } from "react";

const Page = () => {
  const [user, setUser] = useState({});
  const [list, setList] = useState([]);
  const [editId, setEditId] = useState(null);
  const [hobby, setHobby] = useState([]);
  const [error, setError] = useState({});
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);

  const [search, setSearch] = useState("");


  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    const storedData = localStorage.getItem("users");
    if (storedData) {
      setList(JSON.parse(storedData));
    }
  }, []);


  const filteredData = list.filter((item) => {
    return (
      item.email?.toLowerCase().includes(search.toLowerCase()) ||
      item.gender?.toLowerCase().includes(search.toLowerCase()) ||
      item.city?.toLowerCase().includes(search.toLowerCase()) ||
      item.hobby?.join(",").toLowerCase().includes(search.toLowerCase())
    );
  });


  const sortedData = [...filteredData].sort((a, b) => {
    if (sortOrder === "asc") {
      return a.email.localeCompare(b.email);
    } else {
      return b.email.localeCompare(a.email);
    }
  });

  const fi = (page - 1) * limit;
  const li = fi + limit;

 
  const data = sortedData.slice(fi, li);
  const totalPage = Math.ceil(sortedData.length / limit);

  const onChange = (event) => {
    let { name, value, checked } = event.target;

    if (name == "hobby") {
      let newHobby = [...hobby];

      if (checked) newHobby.push(value);
      else newHobby = newHobby.filter((val) => val != value);

      value = newHobby;
      setHobby(newHobby);
    }

    setUser({ ...user, [name]: value });
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (!validation()) return;

    let newList;

    if (editId === null) {
      newList = [...list, { ...user, hobby, id: crypto.randomUUID() }];
    } else {
      newList = list.map((value) => {
        if (value.id === editId) {
          return { ...value, ...user, hobby };
        }
        return value;
      });
      setEditId(null);
    }

    localStorage.setItem("users", JSON.stringify(newList));
    setList(newList);
    setUser({});
    setHobby([]);
  };

  const handleDelete = (id) => {
    const updatedList = list.filter((item) => item.id !== id);
    setList(updatedList);
    localStorage.setItem("users", JSON.stringify(updatedList));
  };

  const handleEdit = (id) => {
    const data = list.find((val) => val.id == id);
    setUser(data);
    setEditId(data.id);
    setHobby(data.hobby || []);
  };

  const validation = () => {
    let error = {};
    if (!user.email) error.email = "email is must";
    if (!user.password) error.password = "password is must";
    else if (user.password.length < 8) error.password = "must be 8 letter";
    if (!user.gender) error.gender = "gender is must";
    if (!hobby || hobby.length === 0) error.hobby = "hobby is must";
    if (!user.city) error.city = "city is must";

    setError(error);
    return Object.keys(error).length == 0;
  };

  return (
    <div className="container">
     
      <div className="row justify-content-center mt-5">
        <div className="col-md-10">

          
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Search..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </div>

          <table className="table table-bordered table-striped">
            <thead>
              <tr>
                <th>No</th>
                <th>Id</th>

               
                <th>
                  Email
                  <select
                    className="form-select form-select-sm d-inline w-auto ms-2"
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                  >
                    <option value="asc">A → Z</option>
                    <option value="desc">Z → A</option>
                  </select>
                </th>

                <th>Gender</th>
                <th>Hobby</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {sortedData.length > 0 ? (
                data.map((value, index) => (
                  <tr key={value.id}>
                    <td>{(page - 1) * limit + index + 1}</td>
                    <td>{value.id}</td>
                    <td>{value.email}</td>
                    <td>{value.gender}</td>
                    <td>{value.hobby?.join(",")}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm me-2"
                        onClick={() => handleDelete(value.id)}
                      >
                        Delete
                      </button>
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => handleEdit(value.id)}
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6}>NO Data</td>
                </tr>
              )}
            </tbody>
          </table>

         
          <div className="d-flex justify-content-center mt-3">
            <button
              className="btn btn-secondary me-2"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Prev
            </button>

            {Array.from({ length: totalPage }, (_, i) => (
              <button
                key={i}
                className={`btn me-1 ${
                  page === i + 1 ? "btn-primary" : "btn-outline-primary"
                }`}
                onClick={() => setPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}

            <button
              className="btn btn-secondary ms-2"
              disabled={page === totalPage}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;