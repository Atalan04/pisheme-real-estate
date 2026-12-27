import api from "../../../services/api";

async function getAgents() {
  const { data } = await api.get("/agents");
  return data;
}

export { getAgents };
