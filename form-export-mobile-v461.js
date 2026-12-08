// FORM v461: export backups through the iOS share sheet.
(function(){
  'use strict';
  function iosDevice(){
    return /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }
  function download(file){
    const url = URL.createObjectURL(file);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 30000);
  }
  window.exportData = async function(){
    const payload = JSON.stringify({
      app: 'FORM',
      version: 1,
      exportedAt: new Date().toISOString(),
      data: db
    }, null, 2);
    const name = `FORM-backup-${TODAY()}.json`;
    const file = new File([payload], name, {type: 'application/json'});

    if (iosDevice() && navigator.share && navigator.canShare) {
      try {
        if (navigator.canShare({files: [file]})) {
          await navigator.share({files: [file], title: 'FORM backup'});
          return;
        }
      } catch (error) {
        if (error?.name === 'AbortError') return;
      }
    }
    download(file);
  };
})();
