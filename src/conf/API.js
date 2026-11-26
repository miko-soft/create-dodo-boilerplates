const env = import.meta.env;
const BASE = env.DODO_API_BASE;

const API = {
  ADMIN: {
    ITEMS: {
      list: `${BASE}/admin/items`,
      base: `${BASE}/admin/items`,
    },
  },
  CUSTOMER: {
    ITEMS: {
      list: `${BASE}/customer/items`,
      base: `${BASE}/customer/items`,
    },
  }
};

export default API;
