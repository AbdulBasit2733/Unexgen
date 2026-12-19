const config = {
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
