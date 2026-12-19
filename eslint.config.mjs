import nextCoreVitals from "eslint-config-next/core-web-vitals";

const config = [{ ignores: [".agents/**"] }, ...nextCoreVitals];

export default config;
