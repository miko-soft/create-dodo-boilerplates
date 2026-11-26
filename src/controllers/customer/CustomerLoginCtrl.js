import { Controller } from '@mikosoft/dodo';
import main from '../../views/pages/customer/login/main.html?raw';

export default class CustomerLoginCtrl extends Controller {
  constructor(app) {
    super();
  }

  async __loader(trx) {
    this.setTitle('My App - Customer Login');
    this.loadView('#main', main);
  }

  async __init(trx) {
    this.bodyClass = [];
    this.username = '';
    this.password = '';
    this.usernameError = '';
    this.passwordError = '';
    this.loginError = '';
    this.loginSuccess = '';
  }

  togglePassword() {
    const input = document.getElementById('password');
    const icon = document.getElementById('togglePasswordIcon');
    if (input.type === 'password') {
      input.type = 'text';
      icon.textContent = '🙈';
    } else {
      input.type = 'password';
      icon.textContent = '👁';
    }
  }

  async login() {
    this.loginError = '';
    this.loginSuccess = '';
    this.usernameError = '';
    this.passwordError = '';

    const username = this.username;
    const password = this.password;

    if (!username) {
      this.usernameError = 'Please enter your username.';
      await this.render();
      return;
    }
    if (!password) {
      this.passwordError = 'Please enter your password.';
      await this.render();
      return;
    }

    try {
      const apiResp = await this.$auth.login({ username, password });
      if (!apiResp) {
        this.loginError = 'Service unavailable. Please try again later.';
      } else if (!apiResp.success) {
        this.loginError = apiResp.message || 'Invalid username or password.';
      } else {
        this.loginSuccess = 'Login successful. Redirecting...';
        return;
      }
    } catch (err) {
      const msg = err?.response?.message || err?.response?.error?.message || err.message;
      this.loginError = msg || 'Login failed. Please try again.';
    }

    await this.render();
  }
}
