async function sendMessage() {
    const inputField = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");
    const message = inputField.value.trim();

    if (!message) return;

    // 1. Show User Message
    chatBox.innerHTML += `<div class="msg user-msg"><b>You:</b> ${message}</div>`;
    inputField.value = "";

    // 2. Show Loading State
    const loadingId = "loading-" + Date.now();
    chatBox.innerHTML += `<div id="${loadingId}" class="msg bot-msg"><i>MITHI is thinking...</i></div>`;
    chatBox.scrollTop = chatBox.scrollHeight;

    try {
        const response = await fetch("/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: message })
        });

        const data = await response.json();
        
        // 3. Replace loading with actual reply
        document.getElementById(loadingId).remove();
        chatBox.innerHTML += `<div class="msg bot-msg"><b>MITHI:</b> ${data.reply}</div>`;

    } catch (error) {
        if(document.getElementById(loadingId)) document.getElementById(loadingId).remove();
        chatBox.innerHTML += `<div class="msg bot-msg" style="color: red;"><b>Error:</b> Could not connect.</div>`;
    }

    chatBox.scrollTop = chatBox.scrollHeight;
}

// Allow Enter Key
document.getElementById("user-input").addEventListener("keypress", function(e) {
    if (e.key === "Enter") sendMessage();
});