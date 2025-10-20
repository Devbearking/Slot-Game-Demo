export const Config = {
    GameConfig: {
        StartBalance: 100,
        SpinCost: 1,
    },

    ReelsConfig: {
        // Grid configuration
        Cols: 3,
        Rows: 3,

        // Symbol configuration
        ReelSymbols: ["sym01", "sym02", "sym03", "sym04", "sym05", "sym06"],
        SymbolWidth: 140,
        SymbolHeight: 128,

        // Animation configuration
        SpinTime: 3000,
        SpinEase: "power2.out",
        SnapDuration: 0.35,
        SnapEase: "back.out(1.4)",

        // ReelBuffers: [
        //     // Reel 1 sequence
        //     ["sym01", "sym05", "sym01", "sym03", "sym04", "sym03", "sym02", "sym04", "sym03", "sym06", "sym03", "sym01", "sym06", "sym01", "sym02", "sym01", "sym02", "sym02", "sym02", "sym01", "sym02", "sym01", "sym04", "sym01", "sym03", "sym06", "sym01", "sym03", "sym02", "sym05"],
        //     // Reel 2 sequence
        //     ["sym03", "sym01", "sym02", "sym02", "sym02", "sym01", "sym04", "sym01", "sym04", "sym01", "sym03", "sym02", "sym04", "sym04", "sym05", "sym02", "sym03", "sym01", "sym01", "sym01", "sym04", "sym05", "sym02", "sym02", "sym02", "sym01", "sym05", "sym06", "sym01", "sym03"],
        //     // Reel 3 sequence
        //     ["sym04", "sym02", "sym05", "sym02", "sym01", "sym05", "sym01", "sym02", "sym01", "sym01", "sym01", "sym04", "sym04", "sym03", "sym03", "sym05", "sym05", "sym04", "sym02", "sym05", "sym02", "sym01", "sym03", "sym02", "sym03", "sym01", "sym04", "sym03", "sym04", "sym02"]
        // ]

        ReelBuffers: [
        "sym01", "sym05", "sym01", "sym03", "sym04", "sym03", "sym02", "sym04", "sym03", "sym06", "sym03", "sym01", "sym06", "sym01", "sym02", "sym01", "sym02", "sym02", "sym02", "sym01", "sym02", "sym01", "sym04", "sym01", "sym03", "sym06", "sym01", "sym03", "sym02", "sym05",
        "sym03", "sym01", "sym02", "sym02", "sym02", "sym01", "sym04", "sym01", "sym04", "sym01", "sym03", "sym02", "sym04", "sym04", "sym05", "sym02", "sym03", "sym01", "sym01", "sym01", "sym04", "sym05", "sym02", "sym02", "sym02", "sym01", "sym05", "sym06", "sym01", "sym03",
        "sym04", "sym02", "sym05", "sym02", "sym01", "sym05", "sym01", "sym02", "sym01", "sym01", "sym01", "sym04", "sym04", "sym03", "sym03", "sym05", "sym05", "sym04", "sym02", "sym05", "sym02", "sym01", "sym03", "sym02", "sym03", "sym01", "sym04", "sym03", "sym04", "sym02"
    ],
    }
};
