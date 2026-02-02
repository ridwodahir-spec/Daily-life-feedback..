
    const sendBtn = document.getElementById('sendBtn');
    const mood = document.getElementById('mood');
    const feedbackText = document.getElementById('feedbackText');
    const result = document.getElementById('result');

    sendBtn.addEventListener('click', function() {
      if (mood.value === "") {
        result.textContent = "Fadlan door mood-kaaga!";
        result.style.color = "red";
        return;
      }

      if (feedbackText.value === "") {
        result.textContent = "Fadlan qor feedback-kaaga!";
        result.style.color = "red";
        return;
      }

      result.textContent = `Thanks! Mood: ${mood.value}, Feedback: ${feedbackText.value}`;
      result.style.color = "green";
      feedbackText.value = "";
      mood.value = "";
    });
 