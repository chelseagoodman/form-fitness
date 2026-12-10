'use strict';
const token=new URLSearchParams(location.search).get('token');
if(!token||!/^[a-f0-9]{64}$/.test(token)){document.querySelector('main').insertAdjacentHTML('afterbegin','<p>This invite link is invalid. Ask the owner for a new one.</p>')}else document.getElementById('inviteToken').value=token;
