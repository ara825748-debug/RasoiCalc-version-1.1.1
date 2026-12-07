/* ===========================================================
   RasoiCalc – in-app dialogs (replace the browser's alert / confirm)
   appDialog.alert({ title, message })            -> Promise<void>
   appDialog.confirm({ title, message, confirmText }) -> Promise<boolean>
   Load BEFORE script.js, pdf.js and edit.js.
   =========================================================== */
(function () {
  'use strict';

  function open({ title, message, confirmText, cancelText, danger }) {
    return new Promise((resolve) => {
      // never stack two dialogs: close any that is still open first
      document
        .querySelectorAll('.confirm-overlay')
        .forEach((el) => el.remove());

      const overlay = document.createElement('div');
      overlay.className = 'confirm-overlay';
      overlay.innerHTML =
        '<div class="confirm-box" role="alertdialog" aria-modal="true" ' +
        'aria-labelledby="confirmTitle" aria-describedby="confirmMsg">' +
        '<h2 id="confirmTitle"></h2><p id="confirmMsg"></p>' +
        '<div class="confirm-actions">' +
        (cancelText
          ? '<button type="button" class="confirm-cancel"></button>'
          : '') +
        '<button type="button" class="confirm-ok"></button>' +
        '</div></div>';

      // textContent keeps dish / ingredient / user-typed names safe
      overlay.querySelector('#confirmTitle').textContent = title;
      overlay.querySelector('#confirmMsg').textContent = message;
      const okBtn = overlay.querySelector('.confirm-ok');
      const cancelBtn = overlay.querySelector('.confirm-cancel'); // null for alerts
      okBtn.textContent = confirmText;
      if (!danger) okBtn.classList.add('primary');
      if (cancelBtn) cancelBtn.textContent = cancelText;

      const previouslyFocused = document.activeElement;

      function close(result) {
        document.removeEventListener('keydown', onKey, true);
        overlay.remove();
        if (previouslyFocused && previouslyFocused.focus)
          previouslyFocused.focus();
        resolve(result);
      }

      function onKey(e) {
        if (e.key === 'Escape') {
          e.preventDefault();
          close(false);
        } else if (e.key === 'Tab') {
          // keep keyboard focus inside the dialog
          e.preventDefault();
          if (cancelBtn) {
            (document.activeElement === cancelBtn ? okBtn : cancelBtn).focus();
          }
        }
      }

      okBtn.addEventListener('click', () => close(true));
      if (cancelBtn) cancelBtn.addEventListener('click', () => close(false));
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) close(false); // click on the dark backdrop
      });
      document.addEventListener('keydown', onKey, true);

      document.body.appendChild(overlay);
      // destructive question -> Cancel is focused; plain message -> OK is focused
      (cancelBtn || okBtn).focus();
    });
  }

  window.appDialog = {
    alert: ({
      title = lang.t('dlgNotice'),
      message,
      confirmText = lang.t('btnOk'),
    }) =>
      open({
        title,
        message,
        confirmText,
        cancelText: null,
        danger: false,
      }).then(() => {}),
    confirm: ({
      title = lang.t('dlgConfirm'),
      message,
      confirmText = lang.t('btnDelete'),
      cancelText = lang.t('btnCancel'),
    }) => open({ title, message, confirmText, cancelText, danger: true }),
  };
})();
