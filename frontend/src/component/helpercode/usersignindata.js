export const userSignInData = (setUserinfo) => {
  return [
    {
      type: "text",
      name: "name",
      placeholder: "Enter your name",
      onchangehandler: (e) =>
        setUserinfo((prev) => ({
          ...prev,
          name: e.target.value,
        })),
    },
    {
      type: "email",
      name: "email",
      placeholder: "Enter your email",
      onchangehandler: (e) =>
        setUserinfo((prev) => ({
          ...prev,
          email: e.target.value,
        })),
    },
    {
      type: "password",
      name: "password",
      placeholder: "Enter your password",
      onchangehandler: (e) =>
        setUserinfo((prev) => ({
          ...prev,
          password: e.target.value,
        })),
    },
  ];
};
