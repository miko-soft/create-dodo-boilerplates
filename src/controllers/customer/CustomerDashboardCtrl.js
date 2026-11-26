import { Controller } from '@mikosoft/dodo';
import main from '../../views/pages/customer/dashboard/main.html?raw';
import sidebar from '../../views/inc/customer/sidebar.html?raw';

export default class CustomerDashboardCtrl extends Controller {
  constructor(app) {
    super();
  }

  async __loader(trx) {
    this.setTitle('My App - Customer Dashboard');
    this.loadView('#main', main);
    this.loadView('#sidebar', sidebar);
  }

  async __init(trx) {
    this.bodyClass = [];
    const user = this.$auth.loggedUser || {};
    this.username = user.username || 'Customer';
    this.userInitials = ((user.first_name?.[0] || '') + (user.last_name?.[0] || '')).toUpperCase() || this.username.slice(0, 2).toUpperCase();
    this.userFullName = [user.first_name, user.last_name].filter(Boolean).join(' ');
  }
}
