const config = {
  ...(process.env.HOSTINGER_BUILD === "1" && { output: "standalone" }),
  async redirects() {
    return [
      {
        source: "/services/solar-epc",
        destination: "/#solutions",
        permanent: true,
      },
    ];
  },
};

export default config;
