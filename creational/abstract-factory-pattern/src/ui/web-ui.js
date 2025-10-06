import { BaseUI } from "./base-ui.js";

class WebUI extends BaseUI {
  async render() {
    const app = document.getElementById("app");
    const data = await this.dataRepository.listData();

    app.innerHTML = `
    <table>
    <thead>
        <tr></tr>
            <th>ID</th>
            <th>Balance</th>
            <th>Age</th>
            <th>Name</th>
            <th>Company</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Address</th>
        </tr>
    </thead>
    <tbody>
        ${data
          .map(
            (item) => `
            <tr>
                <td>${item.id}</td>
                <td>${item.balance}</td>
                <td>${item.age}</td>
                <td>${item.name}</td>
                <td>${item.company}</td>
                <td>${item.phone}</td>
                <td>${item.email}</td>
                <td>${item.address}</td>
            </tr>
        `
          )
          .join("")}
    </tbody>
    </table>
    `;
  }
}

export { WebUI };
