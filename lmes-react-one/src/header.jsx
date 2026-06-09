import icon from "./assets/hero.png";
import img from "./assets/Alone_1.avif";
function Header() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        backgroundColor: "#1976d2",
        padding: "10px",
        marginTop: "5px",
        color: "#fff",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <img src={icon} alt="Icon" height="10px" width="20px" />
        <h3
          style={{
            padding: "0",
            margin: "0",
            color: "#fff",
            marginLeft: "10px",
          }}
        >
          LOGO
        </h3>
      </div>
      <div
        style={{
          display: "flex",
          color: "#fff",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <label style={{ marginLeft: "10px" }}>PRODUCTS</label>
        <label style={{ marginLeft: "10px" }}>PRICING</label>
        <label style={{ marginLeft: "10px" }}>BLOG</label>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <img
          src={img}
          style={{ height: "50px", width: "50px", borderRadius: "50%" }}
        />
      </div>
    </div>
  );
}

export default Header;
