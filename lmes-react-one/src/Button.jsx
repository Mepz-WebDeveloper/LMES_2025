function ButtonNew({ buttonName, onButtonClick }) {
  return (
    <button
      onClick={onButtonClick}
      style={{ backgroundColor: "yellow", padding: "10px", color: "#333" }}
    >
      {buttonName}
    </button>
  );
}

export function LoginForm() {
  return (
    <>
      <input type="text" placeholder="UserName" />
      <input type="password" placeholder="Password" />
    </>
  );
}
export default ButtonNew;
