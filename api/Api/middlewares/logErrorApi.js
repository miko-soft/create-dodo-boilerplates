class LogErrorApi {

  constructor() {
    this.errDoc = null;
  }

  create_errorDoc(err, req) {
    const host = req?.get('host') || '';
    const endpoint = `${req?.method} ${req?.protocol}://${host}${req?.originalUrl}`;
    const client_ip = (req?.headers['x-forwarded-for'] || req?.connection?.remoteAddress || '').split(',')[0].trim();
    this.errDoc = {
      endpoint,
      client_ip,
      status: err.status ?? '',
      message: err.message,
      stack: err.stack
    };
  }

  send2client(res) {
    if (!res) { return; }
    const code = Number(this.errDoc.status);
    const status = Number.isFinite(code) && code >= 400 && code < 600 ? code : 500;
    res.status(status).json({
      success: false,
      errDoc: this.errDoc
    });
  }

  send2console(err) {
    console.log('logErrorApi::', err);
  }

  onBadURL(req, res, next) {
    const err = new Error(`Error 404 (Not Found): ${req.method} ${req.url} `);
    err.status = 404;
    err.level = 'info';
    err.stack = '';
    next(err);
  }

  async onEndpointError(err, req, res, next) {
    this.create_errorDoc(err, req);
    this.send2console(err);
    this.send2client(res);
  }

  onUncaught() {
    process.on('uncaughtException', (err) => {
      err.message = 'UNCAUGHT error:: ' + (err.message || '');
      err.level = 'uncaught';
      const req = global.myapp_api?.req || null;
      const res = global.myapp_api?.res || null;
      this.create_errorDoc(err, req);
      this.send2console(err);
      this.send2client(res);
    });
  }

  onUnhandled() {
    process.on('unhandledRejection', (err) => {
      err.message = 'UNHANDLED error:: ' + (err.message || '');
      err.level = 'unhandled';
      const req = global.myapp_api?.req || null;
      const res = global.myapp_api?.res || null;
      this.create_errorDoc(err, req);
      this.send2console(err);
    });
  }

}


module.exports = new LogErrorApi();
