// Preencha com os dados do seu projeto Supabase.
// Encontre em: Configurações do projeto > API.
window.LAPODSS_CONFIG = {
  url: "https://iqwevxwwtuocpyvyrbzl.supabase.co",
  anonKey: "sb_publishable_pMCLkcdpsXnxwQx2wL-WXw_cH0CNUWQ"
};
window.lapodssSupabase = null;
document.addEventListener("DOMContentLoaded", () => {
  const c = window.LAPODSS_CONFIG;
  if (window.supabase && c.url.startsWith("https://") && !c.anonKey.startsWith("COLE_")) {
    window.lapodssSupabase = window.supabase.createClient(c.url, c.anonKey);
  }
});