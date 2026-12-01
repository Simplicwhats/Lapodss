// Preencha com os dados do seu projeto Supabase.
// Encontre em: Configurações do projeto > API.
window.LAPODSS_CONFIG = {
  url: "https://iqwevxwwtuocpyvyrbzl.supabase.co",
  anonKey: "sb_secret_mAQCK0DWfIPw2LPD5TrXSA_uJeN2gJ-"
};
window.lapodssSupabase = null;
document.addEventListener("DOMContentLoaded", () => {
  const c = window.LAPODSS_CONFIG;
  if (window.supabase && c.url.startsWith("https://") && !c.anonKey.startsWith("COLE_")) {
    window.lapodssSupabase = window.supabase.createClient(c.url, c.anonKey);
  }
});
