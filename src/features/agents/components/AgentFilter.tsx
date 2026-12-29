import type { Agent } from "../types/agent";

export function filterAgents(agents: Agent[], query: string) {
  const searchText = query.trim().toLowerCase();

  if (!searchText) return agents;

  return agents.filter((agent) =>
    [
      agent.name,
      agent.agency,
      agent.email,
      agent.phone,
      ...agent.languages,
    ].some((value) => value.toLowerCase().includes(searchText)),
  );
}
``;
