import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [teams, setTeams] = useState([]);

  useEffect(() => {
  fetch("https://my-json-server.typicode.com/FreSauce/json-ipl/data")
    .then((res) => {
      console.log("Status code:", res.status);
      return res.json();
    })
    .then((data) => {
      console.log("Fetched data:", data);
      const sortedData = data.sort((a, b) => a.NRR - b.NRR
);
      setTeams(sortedData);
    })
    .catch((error) => console.error("Fetch error:", error));
}, []);


  return (
    <div className="container">
      <h2>IPL 2022 Points Table</h2>
      <table>
        <thead>
          <tr>
            <th>Team</th>
            <th>Played</th>
            <th>Won</th>
            <th>Lost</th>
            <th>Points</th>
            <th>NRR</th>
          </tr>
        </thead>
        <tbody>
          {teams.map((team, index) => (
            <tr key={index}>
              <td>{team.Team}</td>
                <td>{team.Matches}</td>
                <td>{team.Won}</td>
                <td>{team.Lost}</td>
                <td>{team.Points}</td>
                <td>{team.NRR}</td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
