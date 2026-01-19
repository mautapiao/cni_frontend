export const environment = {
  production: false,
  msalConfig: {
    auth: {
      clientId: 'a711b056-b564-46ea-b16e-ee5992852b47',
      authority: 'https://login.microsoftonline.com/common',
    },
  },
  apiConfig: {
    scopes: ['User.Read'],
    uri: 'https://graph.microsoft.com/v1.0/me',
  },
};

