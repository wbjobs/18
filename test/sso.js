require("@babel/register");
const { expect } = require('chai');
const { formatSSO, formatOAuth } = require('../src/widget/formatSSO');

describe('SSO Format Function', () => {
  const URL = 'https://test.com/';

  it('should return url with token', () => {
      let ssoUser = '{ "accessToken": "123" }';
      let url = formatSSO(`${URL}?token={{SSO}}`, ssoUser);
      expect(url).to.be.a('string');
      expect(url).to.equal(`${URL}?token=123`);
  });

  it('should return url without token', () => {
    let ssoUser = null;
    let url = formatSSO(`${URL}?token={{SSO}}`, ssoUser);
    expect(url).to.be.a('string');
    expect(url).to.equal(`${URL}?token=`);
  });

  it('should return url without token while local storage item exists', () => {
    let ssoUser = '{}';
    let url = formatSSO(`${URL}?token=`, ssoUser);
    expect(url).to.be.a('string');
    expect(url).to.equal(`${URL}?token=`);
  });

  it('should encode token containing ampersand', () => {
    let ssoUser = '{ "accessToken": "a&b" }';
    let url = formatSSO(`${URL}?token={{SSO}}`, ssoUser);
    expect(url).to.equal(`${URL}?token=a%26b`);
  });

  it('should encode token containing equals sign', () => {
    let ssoUser = '{ "accessToken": "k=v" }';
    let url = formatSSO(`${URL}?token={{SSO}}`, ssoUser);
    expect(url).to.equal(`${URL}?token=k%3Dv`);
  });

  it('should encode token containing spaces', () => {
    let ssoUser = '{ "accessToken": "token with spaces" }';
    let url = formatSSO(`${URL}?token={{SSO}}`, ssoUser);
    expect(url).to.equal(`${URL}?token=token%20with%20spaces`);
  });

  it('should encode token containing mixed special characters', () => {
    let ssoUser = '{ "accessToken": "x&y=z w" }';
    let url = formatSSO(`${URL}?token={{SSO}}`, ssoUser);
    expect(url).to.equal(`${URL}?token=x%26y%3Dz%20w`);
  });
});

describe('OAuth Format Function', () => {
  const URL = 'https://test.com/';

  it('should return url with token', () => {
    let url = formatOAuth(`${URL}?token={{SSO}}`, '123');
    expect(url).to.equal(`${URL}?token=123`);
  });

  it('should return url without token', () => {
    let url = formatOAuth(`${URL}?token={{SSO}}`, null);
    expect(url).to.equal(`${URL}?token=`);
  });

  it('should encode token containing ampersand', () => {
    let url = formatOAuth(`${URL}?token={{SSO}}`, 'a&b');
    expect(url).to.equal(`${URL}?token=a%26b`);
  });

  it('should encode token containing equals sign', () => {
    let url = formatOAuth(`${URL}?token={{SSO}}`, 'k=v');
    expect(url).to.equal(`${URL}?token=k%3Dv`);
  });

  it('should encode token containing spaces', () => {
    let url = formatOAuth(`${URL}?token={{SSO}}`, 'token with spaces');
    expect(url).to.equal(`${URL}?token=token%20with%20spaces`);
  });

  it('should encode token containing mixed special characters', () => {
    let url = formatOAuth(`${URL}?token={{SSO}}`, 'x&y=z w');
    expect(url).to.equal(`${URL}?token=x%26y%3Dz%20w`);
  });
});
