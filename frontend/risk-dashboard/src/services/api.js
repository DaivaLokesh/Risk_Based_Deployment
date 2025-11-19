export const runCycle = async () => {
  const res = await fetch("http://localhost:8000/run-cycle");
  return await res.json();
};
