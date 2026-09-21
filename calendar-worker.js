self.onmessage = (event) => {
    const { catalog, category, selectedValues } = event.data;

    const results = (catalog || []).filter((pianta) => {
        const group = pianta[category] || [];
        return selectedValues.some((value) => group.includes(value));
    });

    self.postMessage({ results });
};
