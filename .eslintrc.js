module.exports = {
  root: true,
  env: {
    node: true,
  },
  overrides: [
    {
      files: ['*.js', '*.ts'],
      extends: ['eslint:recommended'],
    },
  ],
};
