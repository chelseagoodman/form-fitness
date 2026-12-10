(()=>{
  const eye='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
  const eyeOff='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8"/><path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a16 16 0 0 1-3.1 3.9M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7a10 10 0 0 0 3-.5"/></svg>';
  document.querySelectorAll('input[type="password"]').forEach(input=>{
    const wrap=document.createElement('span');
    wrap.className='form-password-wrap';
    input.parentNode.insertBefore(wrap,input);
    wrap.appendChild(input);
    const button=document.createElement('button');
    button.type='button';
    button.className='form-password-toggle';
    button.setAttribute('aria-label','Show password');
    button.setAttribute('aria-pressed','false');
    button.title='Show password';
    button.innerHTML=eye;
    button.addEventListener('click',()=>{
      const reveal=input.type==='password';
      input.type=reveal?'text':'password';
      button.setAttribute('aria-label',reveal?'Hide password':'Show password');
      button.setAttribute('aria-pressed',String(reveal));
      button.title=reveal?'Hide password':'Show password';
      button.innerHTML=reveal?eyeOff:eye;
    });
    wrap.appendChild(button);
  });
})();
