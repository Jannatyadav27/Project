import React from "react";

const Header = () => {
  return (
    <div style={styles.outerContainer}>
      <div style={styles.headerContainer}>
        {/* Left Side - Logo Image */}
        <div style={styles.logoContainer}>
          <img src="\logo.png" alt="Logo" style={styles.logoImage} />
        </div>

        {/* Right Side - Button */}
        <button 
        style={styles.button} 
        onClick={() => window.location.href = "https://forms.gle/PBvS8YmVHZVSRD3H9"}
        >Dream Button</button>
      </div>
    </div>
  );
};

const styles = {
  outerContainer: {
    backgroundColor: "black",
    width: "90%", // Smaller width
    height: "60px", // Adjust height
    margin: "30px auto", // Centered horizontally
    padding: "0px 3px 0.5px 0px",
    boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
    borderRadius: "8px",

  },
  headerContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    height: "100%",
    padding: "0 50px",
    backgroundColor: "#fff",
    borderRadius: "8px",
    boxShadow: "0px 8px 15px rgba(128, 128, 128, 0.4)",
    transform: "translateY(-4px)",
  },
  logoContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  logoImage: {
    width: "150px",
    height: "60px",
  },
  button: {
    backgroundColor: "#FFC107",
    color: "#000",
    border: "2px solid #000",
    borderRadius: "8px",
    padding: "5px 10px",
    fontSize: "14px",
    fontWeight: "900",
    cursor: "pointer",
    boxShadow: "2px 2px 4px rgba(0, 0, 0, 0.2)",
  },
};

export default Header;
