module.exports = {
  apps: [
    {
      name: "email-worker",
      script: "dist/worker.js",
      instances: 2,
      exec_mode: "cluster",
    },
    {
      name: "bull-dashboard",
      script: "dist/index.js",
    },
  ],
};
