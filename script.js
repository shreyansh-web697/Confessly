
/* ==========================================
   CONFESSLY - TEXT ONLY VERSION
   ========================================== */


// 1. TELEGRAM CONFIGURATION

const BOT_TOKEN = "9061813065:AAHYul_6bfkEh7rIe858xvmkyVQgC9VYcHY";
const CHAT_ID = "7811837178";

const TELEGRAM_API =
    `https://api.telegram.org/bot${BOT_TOKEN}`;


// 2. CONFIGURATION

const MAX_NAME_LENGTH = 60;
const MAX_MESSAGE_LENGTH = 3000;


// 3. HTML ELEMENTS

const confessionForm =
    document.getElementById("confessionForm");

const nameInput =
    document.getElementById("name");

const messageInput =
    document.getElementById("message");

const charCount =
    document.getElementById("charCount");

const submitBtn =
    document.getElementById("submitBtn");

const buttonText =
    document.getElementById("buttonText");

const buttonIcon =
    document.getElementById("buttonIcon");

const formStatus =
    document.getElementById("formStatus");

const websiteInput =
    document.getElementById("website");


// 4. SHOW STATUS MESSAGE

function showStatus(message, type) {

    formStatus.textContent = message;

    formStatus.className = `form-status ${type}`;

    formStatus.style.display = "block";

}


// 5. CHARACTER COUNTER

messageInput.addEventListener("input", function () {

    const length = messageInput.value.length;

    charCount.textContent =
        `${length}/${MAX_MESSAGE_LENGTH}`;

});


// 6. BUTTON LOADING STATE

function setLoading(isLoading) {

    submitBtn.disabled = isLoading;

    if (isLoading) {

        buttonText.textContent = "Sending...";
        buttonIcon.textContent = "⏳";

    } else {

        buttonText.textContent = "Send Confession";
        buttonIcon.textContent = "💜";

    }

}


// 7. SEND CONFESSION TO TELEGRAM

async function sendToTelegram(name, message) {

    const text =
        "💜 NEW CONFESSION - CONFESSLY\n\n" +
        "👤 Name: " + name + "\n\n" +
        "💬 Confession:\n" + message;


    const response = await fetch(
        `${TELEGRAM_API}/sendMessage`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                chat_id: CHAT_ID,

                text: text

            })
        }
    );


    const data = await response.json();


    if (!response.ok || !data.ok) {

        console.error("Telegram Error:", data);

        throw new Error(
            data.description ||
            "Unable to send your confession."
        );

    }


    return true;

}


// 8. FORM SUBMISSION

confessionForm.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();


        // Anti-spam protection

        if (
            websiteInput &&
            websiteInput.value.trim() !== ""
        ) {
            return;
        }


        // Get form values

        const name = nameInput.value.trim();

        const message = messageInput.value.trim();


        // Validate name

        if (!name) {

            showStatus(
                "Please enter your name.",
                "error"
            );

            nameInput.focus();

            return;

        }


        if (name.length > MAX_NAME_LENGTH) {

            showStatus(
                "Your name is too long.",
                "error"
            );

            return;

        }


        // Validate confession

        if (!message) {

            showStatus(
                "Please write your confession.",
                "error"
            );

            messageInput.focus();

            return;

        }


        if (message.length > MAX_MESSAGE_LENGTH) {

            showStatus(
                "Your confession is too long.",
                "error"
            );

            return;

        }


        // Validate Telegram configuration

        if (
            BOT_TOKEN === "PASTE_YOUR_BOT_TOKEN_HERE" ||
            CHAT_ID === "PASTE_YOUR_CHAT_ID_HERE"
        ) {

            showStatus(
                "Telegram bot configuration is missing.",
                "error"
            );

            return;

        }


        // Start submission

        setLoading(true);

        showStatus(
            "Sending your confession...",
            "info"
        );


        try {

            // Send confession

            await sendToTelegram(name, message);


            // Success

            showStatus(
                "💜 Your confession has been sent successfully!",
                "success"
            );


            // Reset form

            confessionForm.reset();

            charCount.textContent = "0/3000";


        } catch (error) {

            console.error(
                "Confessly Submission Error:",
                error
            );


            showStatus(
                "Something went wrong: " + error.message,
                "error"
            );

        } finally {

            setLoading(false);

        }

    }
);


// 9. INITIALIZE

charCount.textContent = "0/3000";

console.log("💜 Confessly is ready!");
