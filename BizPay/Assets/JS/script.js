(() => {
    const dialog = document.querySelector('#bizpay-help');
    if (!dialog) return;
    if (!dialog.showModal && window.dialogPolyfill) {
        window.dialogPolyfill.registerDialog(dialog);
    }

    document.querySelectorAll('#show-dialog, [data-open-help]').forEach(trigger => {
        trigger.addEventListener('click', event => {
            event.preventDefault();
            if (dialog.open) return;
            if (typeof dialog.showModal === 'function') {
                dialog.showModal();
            } else {
                window.alert(dialog.querySelector('.mdl-dialog__content').textContent.trim());
            }
        });
    });

    dialog.querySelector('.close').addEventListener('click', () => dialog.close());
})();
