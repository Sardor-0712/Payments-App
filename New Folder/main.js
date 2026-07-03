const now = new Date();
// Date
const day = String(now.getDate()).padStart(2, "0");
const month = String(now.getMonth() + 1).padStart(2, "0");
const year = now.getFullYear();
const formatted = `${day}.${month}.${year}`;

const login = document.getElementById("kirish");
const logo = document.querySelector("h1");
const input_btn = document.getElementById("inp_btn");
const exit = document.getElementById("exit");
const card_name = document.getElementById("name");

const history_all = document.getElementById("history-all");
const input_summa = document.getElementById("summa");
const summa_btn = document.getElementById("summa_send");

const input = document.getElementById("login");
let input_login;
let summa;

input.addEventListener("input", () => {
  input_login = input.value;
});

input_summa.addEventListener("input", () => {
  summa = input_summa.value;
});



login.addEventListener("click", () => {
  if (input_login) {
    logo.textContent = `Xush kelibsiz, ${input_login}!`;
    input_btn.style.display = "none";
    exit.style.display = "block";
    card_name.textContent = input_login;
    input.value = "";
  }
});

exit.addEventListener("click", () => {
  logo.textContent = "Payments App";
  input_btn.style.display = "block";
  exit.style.display = "none";
  card_name.textContent = "Name FirstName";
});

summa_btn.addEventListener("click", () => {
  history_all.innerHTML += `
      <div class="change-name-date">
            <div>
                <h5>Boltayev Sardor</h5>
                    <div class="h-date">
                        <span>${formatted}</span>
                        <span>${now.getHours()}:${now.getMinutes()} </span>
                    </div>
            </div>
            <div class="h-narx"> -${summa}$</div>
        </div>
    `;
});
