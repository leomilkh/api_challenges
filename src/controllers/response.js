export const toResult = async (response) => {
    const text = await response.text();

    // The body can be JSON, XML, plain text or empty, so JSON parsing is optional
    let body = text || undefined;
    if (text) {
        try {
            body = JSON.parse(text);
        } catch {
            body = text;
        }
    }

    return { status: response.status(), headers: response.headers(), body };
};