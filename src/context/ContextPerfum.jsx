import { createContext, useContext, useState, useEffect } from "react";

const PerfumContext = createContext();

export const PerfumeProvider = ({ children }) => {
  const [apiUrl, setApiUrl] = useState("https://api.essentiapura.xyz/api");
  // const [apiUrl, setApiUrl] = useState("http://localhost:6002/api");
  const [perfumes, setPerfumes] = useState();
  const [perfumesForFind, setForFind] = useState();
  const [brands, setBrands] = useState();
  const [loading, setLoading] = useState(true);

  const getAuthHeaders = () => {
    const token = localStorage.getItem("user")
      ? JSON.parse(localStorage.getItem("user")).token
      : null;
    return {
      Authorization: `Bearer ${token}`,
    };
  };

  const updatePerf = async (id, data, selectedFile) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("price", data.price);
    formData.append("priceDecant", data.priceDecant);
    formData.append("quantity", data.quantity);
    formData.append("topNotes", data.topNotes);
    formData.append("middleNotes", data.middleNotes);
    formData.append("baseNotes", data.baseNotes);
    formData.append("is100ml", data.is100ml);
    formData.append("isDecant", data.isDecant);
    formData.append("brand", data.brand);
    formData.append("imagen", selectedFile);
    try {
      const res = await fetch(`${apiUrl}/perfumsupdate/${id}`, {
        method: "PUT",
        body: formData,
        headers: getAuthHeaders(),
      });
      const result = await res.json();
      if (!res.ok) {
        return { ok: false, message: result.message };
      }
      return { ok: true, message: result.message };
    } catch (error) {
      console.log(error);
    }
  };

  const saveBrand = async (data, selectedFile) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("imagen", selectedFile);
    try {
      const res = await fetch(`${apiUrl}/brand`, {
        method: "POST",
        body: formData,
        headers: getAuthHeaders(),
      });
      const result = await res.json();
      if (!res.ok) {
        return { ok: false, message: result.message };
      }

      // const result = await res.json();
      // console.log("Success", result);
      return { ok: true, message: result.message };
    } catch (error) {
      console.log("Error Trying to insert a brand", error);
    }
  };

  const findPerfum = async (perfumeToFind) => {
    let perfumFound = "";
    perfumFound = perfumesForFind?.perfums.filter((perf) =>
      perf.name.toLowerCase().includes(perfumeToFind.toLowerCase()),
    );
    setPerfumes({ perfums: perfumFound });
    console.log(perfumFound);
  };

  const findWithID = (id) => {
    return perfumes.perfums.find((item) => item._id === id);
  };

  const deleteBrand = async (id) => {
    try {
      const res = await fetch(`${apiUrl}/brand/${id}`, {
        method: "PUT",
        headers: getAuthHeaders(),
      });
      const result = await res.json();
      if (!res.ok) {
        console.log("FE: Error trying to delete a brand");
        return { ok: false, message: result.message };
      }
      return { ok: true, message: result.message };
    } catch (error) {
      console.log("FE: Error trying to delete a brand");
    }
  };

  const deletePerfum = async (id) => {
    try {
      const res = await fetch(`${apiUrl}/perfums/${id}`, {
        method: "PUT",
        headers: getAuthHeaders(),
      });
      const deletedPerfum = await res.json();
      console.log("Context", deletedPerfum);
      if (!res.ok) {
        console.log("FE try: Error Trying to delete a perfum");
        return { ok: false, message: deletedPerfum.message };
      }
      return { ok: true, message: deletedPerfum.message };
    } catch (error) {
      console.log("FE Catch: Error Trying to delete a perfum");
      return { ok: false, message: "Error trying to delete perfume" };
    }
  };

  const getData = async (url) => {
    try {
      const api = await fetch(url);
      const data = await api.json();
      if (!data) {
        return { ok: false };
      }
      if (data.status === "falure") {
        return { ok: false };
      }
      return { ok: true, data };
    } catch (error) {
      return { ok: false };
    }
  };

  const getPerfums = async () => {
    const perfums = await getData(`${apiUrl}/perfums`);
    if (!perfums.ok) {
      setLoading(true);
      return;
    } else {
      setLoading(false);
      setPerfumes(perfums.data);
      setForFind(perfums.data);
    }
  };

  const getBrands = async () => {
    const brands = await getData(`${apiUrl}/brands`);
    if (!brands.ok) {
      setLoading(true);
      return;
    } else {
      setLoading(false);
      setBrands(brands.data);
    }
  };

  const savePerfum = async (data, selectedFile) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("price", data.price);
    formData.append("priceDecant", data.priceDecant);
    formData.append("quantity", data.quantity);
    formData.append("topNotes", data.topNotes);
    formData.append("middleNotes", data.middleNotes);
    formData.append("baseNotes", data.baseNotes);
    formData.append("is100ml", data.is100ml);
    formData.append("isDecant", data.isDecant);
    formData.append("brand", data.brand);
    formData.append("imagen", selectedFile);
    try {
      const res = await fetch(`${apiUrl}/perfums`, {
        method: "POST",
        body: formData,
        headers: getAuthHeaders(),
      });
      const result = await res.json();
      if (!res.ok) {
        console.log("error trying to send information to server");
        return { ok: false, message: result.message };
      }
      console.log("Success", result);
      return { ok: true, message: result.message };
    } catch (error) {
      console.log("Err", error);
      return { ok: false, message: "Saved perfum failure" };
    }
  };

  const logIn = async (data) => {
    try {
      const res = await fetch(`${apiUrl}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userName: data.userName,
          password: data.password,
        }),
      });
      const result = await res.json();
      if (!res.ok) {
        return { ok: false, message: result.message };
      }
      // console.log("Login success", result);
      localStorage.setItem(
        "user",
        JSON.stringify({
          username: result.username,
          role: result.role,
          token: result.token,
        }),
      );
      return { ok: true, message: result.message };
    } catch (error) {
      return { ok: false, message: "Error trying to log in" };
    }
  };

  const registerUser = async (data) => {
    try {
      const res = await fetch(`${apiUrl}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        body: JSON.stringify({
          userName: data.userName,
          password: data.password,
          role: data.role,
        }),
      });
      const result = await res.json();
      if (!res.ok) {
        return { ok: false, message: result.message };
      }
      return { ok: true, message: result.message, result };
    } catch (error) {
      return { ok: false, message: "Error trying to register" };
    }
  };

  useEffect(() => {
    getPerfums();
    getBrands();
  }, []);

  return (
    <PerfumContext.Provider
      value={{
        perfumes,
        loading,
        brands,
        findPerfum,
        deletePerfum,
        getPerfums,
        savePerfum,
        findWithID,
        updatePerf,
        saveBrand,
        getBrands,
        deleteBrand,
        logIn,
        registerUser,
      }}
    >
      {children}
    </PerfumContext.Provider>
  );
};

export const usePerfum = () => {
  return useContext(PerfumContext);
};
