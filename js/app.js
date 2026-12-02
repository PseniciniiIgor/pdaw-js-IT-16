const form = document.getElementById("booking-form");
const teamInput = document.getElementById("team-name");
const playersInput = document.getElementById("players-count");
const phoneInput = document.getElementById("phone-number");
const agreeCheckbox = document.getElementById("agree-rules");
const submitBtn = document.getElementById("submit-btn");

const teamError = document.getElementById("team-error");
const playersError = document.getElementById("players-error");
const phoneError = document.getElementById("phone-error");

const formCard = document.getElementById("form-card");
const resultCard = document.getElementById("result-card");
const resultMessage = document.getElementById("result-message");

function showError(input, errorEl, hasError) {
  if (hasError) {
    input.classList.add("invalid");
    errorEl.style.display = "block";
  } else {
    input.classList.remove("invalid");
    errorEl.style.display = "none";
  }
}

function onlyDigits(text) {
  if (text.length === 0) {
    return false;
  }
  const digits = "0123456789";
  for (let i = 0; i < text.length; i++) {
    if (!digits.includes(text[i])) {
      return false;
    }
  }
  return true;
}

function validateTeam() {
  const ok = teamInput.value.trim().length >= 3;
  showError(teamInput, teamError, !ok);
  return ok;
}

function validatePlayers() {
  const value = playersInput.value.trim();
  let ok = false;
  if (onlyDigits(value)) {
    const n = parseInt(value);
    ok = n >= 2 && n <= 6;
  }
  showError(playersInput, playersError, !ok);
  return ok;
}

function validatePhone() {
  const value = phoneInput.value.trim();
  const ok = onlyDigits(value) && value.length === 9;
  showError(phoneInput, phoneError, !ok);
  return ok;
}

agreeCheckbox.addEventListener("change", function () {
  if (agreeCheckbox.checked) {
    submitBtn.disabled = false;
    submitBtn.classList.remove("disabled");
  } else {
    submitBtn.disabled = true;
    submitBtn.classList.add("disabled");
  }
});

teamInput.addEventListener("input", validateTeam);
playersInput.addEventListener("input", validatePlayers);
phoneInput.addEventListener("input", validatePhone);

form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!agreeCheckbox.checked) {
    return;
  }

  const teamOk = validateTeam();
  const playersOk = validatePlayers();
  const phoneOk = validatePhone();

  if (teamOk && playersOk && phoneOk) {
    const teamName = teamInput.value.trim();
    resultMessage.textContent = "";

    const prefix = document.createTextNode("Echipa „");
    const suffix = document.createTextNode("” e înscrisă. Succes la evadare!");
    resultMessage.appendChild(prefix);
    resultMessage.appendChild(document.createTextNode(teamName));
    resultMessage.appendChild(suffix);

    formCard.style.display = "none";
    resultCard.style.display = "block";
  }
});