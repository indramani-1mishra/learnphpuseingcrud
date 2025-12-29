  export const fetchdata = async (setUsersdata, apiurl,API
  ) => {
    try {
      const res = await API.get(apiurl);
      console.log("fetched users data", res.data);

      setUsersdata(res?.data?.users || []); // ✅ safe
    } catch (error) {
      console.log("error while fetching users", error);
    }
  };