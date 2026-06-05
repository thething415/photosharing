async function fetchModel(url) {
  const response = await fetch(`https://7k6lrv-8081.csb.app${url}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}`);
  }

  return response.json();
}

export default fetchModel;
