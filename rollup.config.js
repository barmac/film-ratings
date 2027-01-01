import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import copy from 'rollup-plugin-copy';

export default [
  createConfig('src/background.js', 'dist/background.js', [
    copy({
      targets: [
        { src: 'src/style.css', dest: 'dist' }
      ]
    })
  ]),
  createConfig('src/content-scripts/hboMax.js', 'dist/hboMax.js'),
  createConfig('src/content-scripts/netflix.js', 'dist/netflix.js')
];

// The browser loads all bundles as classic scripts, hence IIFE rather than ES modules.
function createConfig(input, file, plugins = []) {
  return {
    input,
    output: {
      format: 'iife',
      file
    },
    plugins: [
      ...plugins,
      resolve(),
      commonjs()
    ]
  };
}
