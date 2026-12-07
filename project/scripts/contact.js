const feedbackForm = document.querySelector('#feedback-form');
const feedbackStatus = document.querySelector('#feedback-status');

feedbackForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!feedbackForm.reportValidity()) {
        return;
    }

    const submitButton = feedbackForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';
    feedbackStatus.textContent = 'Sending your comments...';
    feedbackStatus.removeAttribute('data-state');

    try {
        const response = await fetch(feedbackForm.action, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
            },
            body: JSON.stringify(Object.fromEntries(new FormData(feedbackForm))),
        });
        const result = await response.json();

        if (!response.ok || result.success === false || result.success === 'false') {
            throw new Error('The form service did not accept the message.');
        }

        feedbackForm.reset();
        feedbackStatus.textContent = 'Thanks. Your comments have been sent.';
    } catch (error) {
        feedbackStatus.textContent = 'Sorry, your comments could not be sent. Please email me directly instead.';
        feedbackStatus.dataset.state = 'error';
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
    }
});