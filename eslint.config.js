import bpmnIoPlugin from 'eslint-plugin-bpmn-io';

const BUILD_SCRIPTS = [ '*.js', '*.mjs' ];
const TESTS = [ 'test/**/*.js' ];

export default [
  {
    ignores: [ 'dist/', 'artifacts/' ]
  },
  ...withFiles(bpmnIoPlugin.configs.browser, [ 'src/**/*.js' ]),
  ...withFiles(bpmnIoPlugin.configs.node, [ ...BUILD_SCRIPTS, ...TESTS ]),
  ...withFiles(bpmnIoPlugin.configs.mocha, TESTS)
];

function withFiles(configs, files) {
  return configs.map(config => ({ ...config, files }));
}
