/* ============================================================
   dashboard.js — DIGIVAULT
   Provides: openAccountPage(), toggleDashboard(), doLogout()
   Uses ONLY localStorage
============================================================ */

function openAccountPage() {
  var user = null;
  try { user = JSON.parse(localStorage.getItem('tw_user')); } catch(e) {}
  window.location.href = user ? 'account.html' : 'login.html';
}

function toggleDashboard() {
  openAccountPage();
}

function doLogout() {
  localStorage.removeItem('tw_user');
  sessionStorage.removeItem('tw_user');
  window.location.reload();
}