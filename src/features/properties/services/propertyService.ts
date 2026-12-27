import api from "../../../services/api";

async function getProperties() {
  const { data } = await api.get("/properties");
  return data;
}

export { getProperties };
