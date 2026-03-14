export const fetchComponents = async (imageFile) => {
    // Simulate network delay for "processing" the image
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                {id: 1, name: "Resistor (R1, R2)"},
                {id: 2, name: "LED (D1)"},
                {id: 3, name: "LDR (Photoresistor)"},
                {id: 4, name: "Transistor (Q1 - BC547)"},
                {id: 5, name: "Battery (9V)"}
            ]);
        }, 1200); // 1.2 second delay to simulate detection
    });
};
