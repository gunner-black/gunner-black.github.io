/* 
    id= "cookie-banner" class="hidden"
    <button id="cookie-accept">Aceitar</button>
    <button id="cookie-decline">Recusar</button>
*/

if (!localStorage.getItem('cookie-consent')) {
    document.getElementById('cookie-banner').classList.remove('hidden');
}
document.getElementById('cookie-accept').onclick = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    document.getElementById('cookie-banner').classList.add('hidden');
    loadAnalytics();
};
document.getElementById('cookie-decline').onclick = () => {
    localStorage.setItem('cookie-consent', 'declined');
    document.getElementById('cookie-banner').classList.add('hidden');
};   