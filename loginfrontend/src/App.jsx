import { useState } from "react";
import Hero from "./component/Hero";

const App = () => {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const sendLoginData = (e) => {
    e.preventDefault()
    console.log("Futok!");

    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      "username": username,
      "password": password
    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    };

    fetch("http://127.0.0.1:8000/api/token/", requestOptions)
      .then((response) => response.json())
      .then((result) => {
        localStorage.setItem("refresh", result.refresh)
        localStorage.setItem("access", result.access)

      })
      .catch((error) => console.error(error));
  }

  const secret = () => {
    const accessToken = localStorage.getItem("access")
    if (accessToken === null) {
      alert("Ez így nem megy kérem!")
      return
    }

    const myHeaders = new Headers();
    myHeaders.append("Authorization", "Bearer " + accessToken);

    const requestOptions = {
      method: "GET",
      headers: myHeaders,
      redirect: "follow"
    };

    fetch("http://127.0.0.1:8000/whoami/", requestOptions)
      .then((response) => response.text())
      .then((result) => alert(result))
      .catch((error) => console.error(error));
  }

  return (<div>
    <h1>Bejelentkezés</h1>
    <form onSubmit={sendLoginData}>
      <label>Felhasználónév: {username}</label> <br />
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      /> <br />
      <label>Jelszó:</label> <br />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      /> <br />
      <input type="submit" value="Bejelentkezés" />
    </form>


    <button onClick={secret}>Mi a titok?</button>

  </div>
  )
}

export default App