const contact = { email: "", whatsapp: "" };
const form = document.getElementById('lead-form');
const feedback = document.getElementById('form-feedback');
const note = document.getElementById('form-note');
const submit = document.getElementById('submit-btn');
const configured = Boolean(contact.email || contact.whatsapp);
if(configured){
  note.textContent='I dati verranno inseriti in una bozza nel tuo programma di posta o WhatsApp. Potrai controllarli prima di inviarli.';
  submit.textContent='Continua e invia la richiesta';
}
form.addEventListener('submit',async e=>{
  e.preventDefault();
  const data=new FormData(form);
  const subject='Richiesta preventivo sito web';
  const msg=['Ciao Cosimo, vorrei ricevere informazioni per il mio sito web.', 'Nome: '+data.get('name'), 'Attività: '+(data.get('business')||'Non indicata'), 'Email: '+data.get('email'), 'Telefono: '+(data.get('phone')||'Non indicato'), 'Progetto: '+data.get('message')].join('\n');
  feedback.hidden=false;
  if(contact.whatsapp){window.open('https://wa.me/'+contact.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer');feedback.textContent='La richiesta è pronta su WhatsApp: invia il messaggio per completare il contatto.';}
  else if(contact.email){window.location.href='mailto:'+contact.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(msg);feedback.textContent='Controlla la bozza nel tuo programma di posta e inviala per completare il contatto.';}
  else {
    feedback.textContent='Anteprima: nessun dato è stato inviato. Il recapito di Cosimo deve ancora essere collegato.';
  }
});
