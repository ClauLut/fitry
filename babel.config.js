module.exports = (api) => {
  const isTest = api.env('test');
  if(isTest) {
    return {}
  }
  const plugins = ['@babel/plugin-syntax-jsx'];
  const presets = ['@babel/preset-env', ['@babel/preset-react', {"runtime": "automatic"}]]
  return {
    plugins,
    presets
  }
}
