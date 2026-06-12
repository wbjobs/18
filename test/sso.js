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

  it('should encode special characters in SSO token', () => {
    let ssoUser = '{ "accessToken": "abc def&x=y" }';
    let url = formatSSO(`${URL}?token={{SSO}}`, ssoUser);
    expect(url).to.be.a('string');
    expect(url).to.equal(`${URL}?token=abc%20def%26x%3Dy`);
  });
});

describe('OAuth Format Function', () => {
  const URL = 'https://test.com/';

  it('should return url with token', () => {
    let url = formatOAuth(`${URL}?token={{SSO}}`, '123');
    expect(url).to.be.a('string');
    expect(url).to.equal(`${URL}?token=123`);
  });

  it('should encode special characters in OAuth token', () => {
    let url = formatOAuth(`${URL}?token={{SSO}}`, 'abc def&x=y');
    expect(url).to.be.a('string');
    expect(url).to.equal(`${URL}?token=abc%20def%26x%3Dy`);
  });

  it('should return url without token', () => {
    let url = formatOAuth(`${URL}?token={{SSO}}`, null);
    expect(url).to.be.a('string');
    expect(url).to.equal(`${URL}?token=`);
  });
});
