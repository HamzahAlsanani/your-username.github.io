const form = document.getElementById('contactForm');
const statusDiv = document.getElementById('formStatus');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    statusDiv.innerHTML = "جاري الإرسال...";
    statusDiv.style.color = "blue";

    const formData = new FormData(form);
    try {
        const response = await fetch(form.action, {
            method: form.method,
            body: formData,
            headers: { 'Accept': 'application/json' }
        });
        if (response.ok) {
            statusDiv.innerHTML = "✅ تم إرسال طلبك بنجاح! سأتواصل معك قريبًا.";
            statusDiv.style.color = "green";
            form.reset();
        } else {
            statusDiv.innerHTML = "❌ حدث خطأ، حاول مرة أخرى.";
            statusDiv.style.color = "red";
        }
    } catch (error) {
        statusDiv.innerHTML = "⚠️ فشل الاتصال، تحقق من اتصالك بالإنترنت.";
        statusDiv.style.color = "red";
    }
});