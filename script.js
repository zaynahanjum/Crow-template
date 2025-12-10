document.getElementById('sayBtn').addEventListener('click', async () => {
  const name = document.getElementById('name').value || 'World';

  try {
    const res = await fetch(`http://localhost:8080/hello?name=${encodeURIComponent(name)}`, {
      method: "GET",
      mode: "cors"
    });

    if (!res.ok) throw new Error('Network response was not ok');

    const data = await res.json();
    document.getElementById('output').textContent = data.message;

  } catch (err) {
    document.getElementById('output').textContent = 'Error: ' + err.message;
  }
});
