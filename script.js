(function(){
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;
  const storageKey = 'prefers-theme';

  function setTheme(name){
    if(name === 'dark'){
      body.classList.add('dark');
      themeToggle.setAttribute('aria-pressed','true');
    } else {
      body.classList.remove('dark');
      themeToggle.setAttribute('aria-pressed','false');
    }
    try{ localStorage.setItem(storageKey,name) }catch(e){}
  }

  function currentPref(){
    try{ return localStorage.getItem(storageKey) }catch(e){return null}
  }

  // Initialize
  const saved = currentPref();
  if(saved){ setTheme(saved); }
  else if(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches){
    setTheme('dark');
  } else {
    setTheme('light');
  }

  themeToggle.addEventListener('click',()=>{
    const now = body.classList.contains('dark') ? 'light' : 'dark';
    setTheme(now);
  });
})();
