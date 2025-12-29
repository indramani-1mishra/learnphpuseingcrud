import React, { useEffect, useState } from "react";
import API from "../api/Api";
import { fetchdata } from "../helpercode/fetchdatacode";
import { CiSearch } from "react-icons/ci";
export default function Fetchusers() {
  const apiurl = "/users/Fetchuser.php";
  const updateapi = "/users/Updateuser.php";
  const [usersdata, setUsersdata] = useState([]);
  const [iseditmode, setIsemode] = useState(false);
  const [currenteditid, setCurrenteditid] = useState(null);
  const [editdata, setEditdata] = useState({
    id: null,
    name: "",
    email: "",
  });
  const [searchvalue,setsearchvalue]= useState('');
  const [searchdata,setsearchdata]=useState({});

  useEffect(() => {
    fetchdata1();
  }, [editdata]);

  const fetchdata1 = async () => {
    await fetchdata(setUsersdata, apiurl, API);
  };


  const editusers = (user) => {
    setCurrenteditid(user.id);
    setEditdata({
        id: user.id,
      name: user.name,
      email: user.email,
    });
    setIsemode(true);
  };


  const onsavehandler = (id) => {
    
    console.log("Saving user:", id, editdata);
    
    updatedatainbackend(updateapi, editdata, API);
    
    setIsemode(false);
    setCurrenteditid(null);
    setEditdata({ name: "", email: "" });
  };

 
  const cancelEdit = () => {
    setIsemode(false);
    setCurrenteditid(null);
    setEditdata({ name: "", email: "" });
  };

  const updatedatainbackend = async (updateapi, editdata, API) => {
    try {
      const res = await API.post(updateapi, editdata);
        console.log("user data updated", res.data);}
        catch (error) {
        console.log("error while updating user data", error);
        }
    };
    const ondeletehandler =async (id) => {
      await API.post("/users/deletetable.php",{id:id});
        fetchdata1();
    }

    const Search = async()=>{
      if(searchvalue.trim===''){
        console.log("search is empty");
      }
      console.log("search for",searchvalue);
      const response = await API.get(`users/fetchuserbynameoremail.php?search=${searchvalue}`);
      //console.log(response?.data?.data[0]);
        console.log(response.data);
      if(response.status===200){
        setsearchdata(response?.data[0]);
        setsearchvalue('');
      alert('data fetched successfully');
    }
    }
  return (
    <div className="max-w-5xl mx-auto mt-6 p-4 bg-white shadow-lg rounded-lg bg-black-800">
        <div className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-5xl mx-auto px-4 py-3">
        <h1 className="text-xl font-semibold text-center text-gray-800 mb-2 uppercase">
          Search User
        </h1>

        <div className="relative">
          <input
            value={searchvalue}
            onChange={(e)=>setsearchvalue(e.target.value)}
            type="text"
            placeholder="Search by name or email"
            className="
              w-full
              shadow-sm
            
              rounded-full
              px-5 py-2
              pr-12
              outline-none
              focus:border-amber-600
              focus:ring-2
              focus:ring-amber-300
              transition
            "
          />
          <CiSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" onClick={()=>Search()} />
        </div>
      </div>
    </div>
   {
    searchdata.id && <div className="mb-10 mt-2">
      <h2 className="text-2xl font-bold text-center uppercase bg-amber-700 text-white py-2 rounded">
       search result
      </h2>
       <table className="w-full border border-gray-300 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2">ID</th>
              <th className="border px-4 py-2">Name</th>
              <th className="border px-4 py-2">Email</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr className="text-center hover:bg-gray-50 transition">
              <td className="border px-4 py-2">{searchdata?.id}</td>
              <td className="border px-4 py-2">{searchdata?.name}</td>
              <td className="border px-4 py-2">{searchdata?.email}</td>

            </tr>
          </tbody>
          </table>
    </div>
   }
      <h2 className="text-2xl font-bold text-center uppercase bg-amber-700 text-white py-2 rounded">
        All Users
      </h2>

      <div className="overflow-x-auto mt-5">
        <table className="w-full border border-gray-300 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2">ID</th>
              <th className="border px-4 py-2">Name</th>
              <th className="border px-4 py-2">Email</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {usersdata.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center py-4 text-gray-500">
                  No users found
                </td>
              </tr>
            ) : (
              usersdata.map((user) => (
                <tr
                  key={user.id}
                  className="text-center hover:bg-gray-50 transition"
                >
                  <td className="border px-4 py-2">{user.id}</td>

                  
                  <td className="border px-4 py-2">
                    {iseditmode && user.id === currenteditid ? (
                      <input
                        type="text"
                        value={editdata.name}
                        onChange={(e) =>
                          setEditdata((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }))
                        }
                        className="border px-2 py-1 rounded w-full"
                      />
                    ) : (
                      user.name
                    )}
                  </td>

                  
                  <td className="border px-4 py-2">
                    {iseditmode && user.id === currenteditid ? (
                      <input
                        type="email"
                        value={editdata.email}
                        onChange={(e) =>
                          setEditdata((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        className="border px-2 py-1 rounded w-full"
                      />
                    ) : (
                      user.email
                    )}
                  </td>

                  {/* ACTIONS */}
                  <td className="border px-4 py-2 space-x-2">
                    {iseditmode && user.id === currenteditid ? (
                      <>
                        <button
                          onClick={() => onsavehandler(user.id)}
                          className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-xs"
                        >
                          Save
                        </button>
                        <button
                          onClick={cancelEdit}
                          className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded text-xs"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs" onClick={()=>ondeletehandler(user?.id)}>
                          Delete
                        </button>
                        <button
                          onClick={() => editusers(user)}
                          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs"
                        >
                          Edit
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
