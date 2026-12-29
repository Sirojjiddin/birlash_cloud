// Server JSON o'rniga bo'sh yoki boshqa javob qaytarsa, tushunarli xato ko'rsatiladi.
(function () {
  Response.prototype.json = function () {
    const status = this.status;
    return this.text().then(function (t) {
      try { return JSON.parse(t); }
      catch (e) { throw new Error('Server ishlamayapti (HTTP ' + status + '). Birozdan keyin qayta urinib ko\'ring.'); }
    });
  };
})();
