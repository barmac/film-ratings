export default {
  ignoreFiles: [
    'test/',
    'src/',
    'package*',
    '*.config.js',
    'web-ext-config.mjs',
    '*.md'
  ],
  artifactsDir: 'artifacts',
  build: {
    overwriteDest: true
  }
};
