async function getUser() {
    try {
        const res = await fetch("https://randomuser.me/api/");
        const data = await res.json();

        const user = data.results[0];

        document.getElementById("profilePic").src = user.picture.large;
        document.getElementById("name").textContent =
            user.name.title + " " + user.name.first + " " + user.name.last;

        document.getElementById("gender").textContent = user.gender;
        document.getElementById("email").textContent = user.email;
        document.getElementById("phone").textContent = user.phone;

    } catch (error) {
        console.error("Error fetching user:", error);
    }
}

// Load new user on refresh
window.onload = getUser;