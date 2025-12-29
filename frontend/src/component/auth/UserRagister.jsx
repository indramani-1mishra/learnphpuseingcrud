import React from "react";

export default function UserRagister({
  h1name,
  inputdata,
  submitButton,
  onsubmithandler,
  userinfo,
}) {
  return (
    <div
      className="md:w-[30%] flex flex-col justify-center items-center p-4 shadow-[0px_0px_3px_0px_gray] m-auto"
      style={{ borderRadius: "5px" }}
    >
      <h1 className="uppercase bg-gray-300 w-full text-center">
        {h1name}
      </h1>

      <form
        onSubmit={onsubmithandler}
        className="flex flex-col justify-center items-center gap-4 mt-4 w-full"
      >
        {inputdata.map((data, index) => (
          <React.Fragment key={index}>
            <input
              type={data.type}
              name={data.name}
              placeholder={data.placeholder}
              value={userinfo[data.name]}  
              onChange={data.onchangehandler}
              className="w-[90%] m-auto outline-none shadow-md p-2"
            />
          </React.Fragment>
        ))}

        <button
          type="submit"
          className="bg-indigo-600 text-white px-5 py-2 rounded-lg cursor-pointer
                     hover:bg-indigo-700 focus:outline-none 
                     focus:ring-2 focus:ring-indigo-400 transition"
        >
          {submitButton}
        </button>
      </form>
    </div>
  );
}
