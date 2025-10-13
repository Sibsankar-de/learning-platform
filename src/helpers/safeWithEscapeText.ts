const safeWithEscapeText = (text: string) => {
    const escapeRegExp = (string: string): string =>
        string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const safeText = escapeRegExp(text);

    return safeText;
};

export default safeWithEscapeText;