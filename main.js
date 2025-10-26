
let websites = [];

    function addWebsite(event) {
      event.preventDefault();

      const name = document.getElementById("siteName").value.trim();
      const url = document.getElementById("siteURL").value.trim();

      
      if (!name || !url) {
        alert("Please fill in both fields!");
        return;
      }

      if (!/^https?:\/\//.test(url)) {
        alert("URL must start with http:// or https://");
        return;
      }

      
      websites.push({ name, url });
      displayWebsites();

      
      document.getElementById("websiteForm").reset();
    }

    function displayWebsites() {
      const tbody = document.getElementById("tableBody");
      tbody.innerHTML = "";

      websites.forEach((site, index) => {
        const row = `
          <tr>
            <td>${index + 1}</td>
            <td>${site.name}</td>
            <td><a href="${site.url}" target="_blank" class="btn btn-success btn-sm">Visit</a></td>
            <td><button class="btn btn-danger btn-sm" onclick="deleteWebsite(${index})">Delete</button></td>
          </tr>`;
        tbody.innerHTML += row;
      });
    }

    function deleteWebsite(index) {
      websites.splice(index, 1);
      displayWebsites();
    }