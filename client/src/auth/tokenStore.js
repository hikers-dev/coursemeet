export const tokenStore = {
  accessToken: null,
  refreshToken: null,

  setTokens({accessToken: a, refreshToken: r}) {
    this.accessToken = a;
    this.refreshToken = r;
  },
};
