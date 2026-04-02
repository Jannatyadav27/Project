import axios from "axios";
import { useEffect, useState } from "react";
import { API_BASE_URL } from "../config"; // Adjust path if needed

const MyComponent = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get(`${API_BASE_URL}/api/data`)
      .then((response) => setData(response.data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  return (
    <div>
      <h1>Data from Backend</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};

export default MyComponent;
