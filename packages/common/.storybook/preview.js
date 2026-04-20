export const parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" },
  backgrounds: {
    default: 'grey',
    values: [
      {
        name: 'grey',
        value: '#CBD5E1',
      },
      {
        name: 'lila',
        value: '#E2D1FF',
      },
      {
        name: 'white',
        value: '#ffffff',
      },
    ],
  },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/,
    },
  },
}