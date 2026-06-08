// 🔒 Credentials and threshold
const USERNAME = "Shalaka";
const PASSWORD = "abc@123";
const MAX_ATTEMPTS = 3;

// 🌍 Global counter
var failedAttempts = 0;

// 📝 Simulated login attempts
const attempts = [{ user: "Shalaka", pass: "wrong1" },{ user: "Shalaka", pass: "wrong2" },
  { user: "Shalaka", pass: "wrong3" },{ user: "Shalaka", pass: "abc@123" }];

let i = 0;
do {
  let attempt = attempts[i];

  if (attempt.user === USERNAME && attempt.pass === PASSWORD) {
    console.log("✅ Login successful");
    break;
  } else {
    failedAttempts++;
    console.log("❌ Failed attempt:", failedAttempts);
    if (failedAttempts >= MAX_ATTEMPTS) {
      console.log("🔒 Account locked");
      break;
    }
  }

  i++;
} while (i < attempts.length);
