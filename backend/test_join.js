async function test() {
    try {
        console.log("Logging in...");
        const loginRes = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'sid@dev.com', password: 'pass1234' })
        });
        const loginData = await loginRes.json();
        const token = loginData.token;
        console.log("Token obtained.");

        console.log("Fetching teams...");
        const teamsRes = await fetch('http://localhost:5000/api/teams/public/looking');
        const teamsData = await teamsRes.json();
        const teamId = teamsData[0]._id;
        console.log("Found team:", teamsData[0].name, "ID:", teamId);

        console.log("Sending join request...");
        const joinRes = await fetch(`http://localhost:5000/api/teams/${teamId}/join`, {
            method: 'POST', headers: { 'Authorization': `Bearer ${token}` }
        });
        
        console.log("Status:", joinRes.status);
        const joinData = await joinRes.json();
        console.log("Data:", joinData);
    } catch (err) {
        console.log("FAILED.", err.message);
    }
}
test();
